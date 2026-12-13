import { useCallback, useEffect, useState } from 'react';
import {
  configured,
  getProfile,
  listItems,
  readDemo,
  readDemoProfile,
  removeItem,
  saveItem,
  saveProfile,
  writeDemo,
  writeDemoProfile
} from '../lib/supabase.js';
import { defaultProfile, normalizeItem } from '../lib/data.js';

export function useWorkspace({ user, userId, notify, onProfileLoaded }) {
  const [items, setItems] = useState(() => (configured ? [] : readDemo()));
  const [profile, setProfile] = useState(() => (configured ? defaultProfile() : readDemoProfile()));
  const [loading, setLoading] = useState(configured);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    if (!configured) {
      const localProfile = readDemoProfile();
      setProfile(localProfile);
      onProfileLoaded?.(localProfile);
      setLoading(false);
      return;
    }

    let active = true;
    setItems([]);
    setError('');
    if (!userId) {
      setLoading(false);
      return;
    }

    setLoading(true);
    Promise.all([listItems(), getProfile(user).catch(() => defaultProfile())])
      .then(([fetchedItems, fetchedProfile]) => {
        if (!active) return;
        setItems(fetchedItems);
        setProfile(fetchedProfile);
        onProfileLoaded?.(fetchedProfile);
      })
      .catch((err) => {
        if (!active) return;
        setError(err.message || 'Ocurrió un problema al conectar con Supabase.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [user, userId, retryCount, onProfileLoaded]);

  const applyItems = useCallback((nextItems) => {
    const normalized = nextItems.map(normalizeItem);
    if (!configured) writeDemo(normalized);
    setItems(normalized);
  }, []);

  const save = useCallback(
    async (draft) => {
      if (busy) return null;
      setBusy(true);
      try {
        const now = new Date().toISOString();
        const normalized = normalizeItem({
          ...draft,
          updated_at: now
        });

        const saved = configured
          ? await saveItem(normalized, userId)
          : {
              ...normalized,
              id: normalized.id || crypto.randomUUID(),
              created_at: normalized.created_at || now,
              updated_at: now
            };

        const exists = items.some((x) => x.id === saved.id);
        const next = exists ? items.map((x) => (x.id === saved.id ? saved : x)) : [saved, ...items];
        applyItems(next);
        notify?.(
          exists
            ? 'Cambios guardados correctamente.'
            : `${saved.kind === 'project' ? 'Proyecto' : 'Recurso'} creado correctamente.`,
          false
        );
        return saved;
      } catch (err) {
        notify?.(err.message || 'No se pudo guardar el elemento.', true);
        return null;
      } finally {
        setBusy(false);
      }
    },
    [busy, items, userId, applyItems, notify]
  );

  const remove = useCallback(
    async (item) => {
      if (busy || !item) return false;
      setBusy(true);
      try {
        if (configured) await removeItem(item.id, userId);
        applyItems(items.filter((x) => x.id !== item.id));
        notify?.(`«${item.title}» eliminado correctamente.`, false);
        return true;
      } catch (err) {
        notify?.(err.message || 'No se pudo eliminar el elemento.', true);
        return false;
      } finally {
        setBusy(false);
      }
    },
    [busy, items, userId, applyItems, notify]
  );

  const updateProfile = useCallback(
    async (nextProfile) => {
      if (busy) return null;
      setBusy(true);
      try {
        const saved = configured ? await saveProfile(nextProfile, userId) : writeDemoProfile(nextProfile);
        setProfile(saved);
        onProfileLoaded?.(saved);
        notify?.('Preferencias del perfil guardadas.', false);
        return saved;
      } catch (err) {
        notify?.(err.message || 'No se pudieron guardar las preferencias.', true);
        return null;
      } finally {
        setBusy(false);
      }
    },
    [busy, userId, notify, onProfileLoaded]
  );

  const retry = useCallback(() => setRetryCount((c) => c + 1), []);

  const exportJson = useCallback(() => {
    const payload = {
      exported_at: new Date().toISOString(),
      source: configured ? 'supabase' : 'demo-local',
      profile,
      items
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `devhub-studio-respaldo-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    notify?.('Respaldo JSON descargado.', false);
  }, [items, profile, notify]);

  return {
    items,
    profile,
    loading,
    error,
    busy,
    save,
    remove,
    updateProfile,
    retry,
    exportJson
  };
}
