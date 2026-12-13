import { createClient } from '@supabase/supabase-js';
import { demo, defaultProfile, normalizeItem } from './data.js';

const url = import.meta.env.VITE_SUPABASE_URL?.trim();
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim();

export const configured = Boolean(url && key);
export const supabase = configured ? createClient(url, key) : null;

const STORAGE_ITEMS_V2 = 'devhub-studio-demo-v2';
const STORAGE_ITEMS_V1 = 'devhub-studio-demo-v1';
const STORAGE_PROFILE = 'devhub-studio-profile-v1';

export function readDemo() {
  try {
    const v2 = localStorage.getItem(STORAGE_ITEMS_V2);
    if (v2) {
      const parsed = JSON.parse(v2);
      if (Array.isArray(parsed)) return parsed.map(normalizeItem);
    }
    const v1 = localStorage.getItem(STORAGE_ITEMS_V1);
    if (v1) {
      const migrated = JSON.parse(v1);
      if (Array.isArray(migrated)) {
        const normalized = migrated.map(normalizeItem);
        localStorage.setItem(STORAGE_ITEMS_V2, JSON.stringify(normalized));
        return normalized;
      }
    }
    return demo.map(normalizeItem);
  } catch {
    return demo.map(normalizeItem);
  }
}

export function writeDemo(items) {
  localStorage.setItem(STORAGE_ITEMS_V2, JSON.stringify(items.map(normalizeItem)));
}

export function readDemoProfile() {
  try {
    const raw = localStorage.getItem(STORAGE_PROFILE);
    if (!raw) return defaultProfile();
    return { ...defaultProfile(), ...JSON.parse(raw) };
  } catch {
    return defaultProfile();
  }
}

export function writeDemoProfile(profile) {
  const merged = { ...defaultProfile(), ...profile };
  localStorage.setItem(STORAGE_PROFILE, JSON.stringify(merged));
  return merged;
}

export async function listItems() {
  const { data, error } = await supabase
    .from('devhub_items')
    .select('*')
    .order('updated_at', { ascending: false });
  if (error) throw error;
  return (data || []).map(normalizeItem);
}

export async function saveItem(item, userId) {
  const normalized = normalizeItem(item);
  const { id, created_at, updated_at, user_id, ...fields } = normalized;
  const query = id
    ? supabase.from('devhub_items').update(fields).eq('id', id).eq('user_id', userId)
    : supabase.from('devhub_items').insert({ ...fields, user_id: userId });

  const { data, error } = await query.select().single();
  if (error) throw error;
  return normalizeItem(data);
}

export async function removeItem(id, userId) {
  const { data, error } = await supabase
    .from('devhub_items')
    .delete()
    .eq('id', id)
    .eq('user_id', userId)
    .select('id')
    .single();
  if (error) throw error;
  return data;
}

export async function getProfile(user) {
  if (!user?.id) return defaultProfile();
  const { data, error } = await supabase
    .from('devhub_profiles')
    .select('*')
    .eq('user_id', user.id)
    .maybeSingle();

  if (error) throw error;
  if (data) return { ...defaultProfile(), ...data };

  return {
    ...defaultProfile(),
    full_name: user.user_metadata?.full_name || ''
  };
}

export async function saveProfile(profile, userId) {
  const payload = {
    user_id: userId,
    full_name: String(profile.full_name || '').trim(),
    avatar_url: String(profile.avatar_url || '').trim(),
    visual_theme: profile.visual_theme === 'light' ? 'light' : 'dark',
    reduced_motion: Boolean(profile.reduced_motion),
    compact_density: Boolean(profile.compact_density)
  };

  const { data, error } = await supabase
    .from('devhub_profiles')
    .upsert(payload, { onConflict: 'user_id' })
    .select()
    .single();
  if (error) throw error;
  return { ...defaultProfile(), ...data };
}
