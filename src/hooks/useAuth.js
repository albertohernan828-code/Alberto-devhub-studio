import { useEffect, useState, useCallback } from 'react';
import { configured, supabase } from '../lib/supabase.js';

export function useAuth(onMessage) {
  const [session, setSession] = useState(null);
  const [checking, setChecking] = useState(configured);

  useEffect(() => {
    if (!configured || !supabase) {
      setChecking(false);
      return;
    }

    let active = true;
    supabase.auth
      .getSession()
      .then(({ data, error }) => {
        if (!active) return;
        if (error) onMessage?.(error.message, true);
        setSession(data?.session || null);
        setChecking(false);
      })
      .catch((err) => {
        if (!active) return;
        onMessage?.(err.message || 'No se pudo verificar la sesión.', true);
        setChecking(false);
      });

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!active) return;
      setSession(nextSession);
      setChecking(false);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [onMessage]);

  const signIn = useCallback(async ({ email, password }) => {
    if (!supabase) return;
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
  }, []);

  const signUp = useCallback(async ({ email, password, fullName }) => {
    if (!supabase) return { needsEmailConfirmation: false };
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: window.location.origin + window.location.pathname,
        data: { full_name: String(fullName || '').trim() }
      }
    });
    if (error) throw error;
    return { needsEmailConfirmation: !data.session };
  }, []);

  const signOut = useCallback(async () => {
    if (!supabase) return;
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  }, []);

  return {
    configured,
    session,
    user: session?.user || null,
    userId: session?.user?.id || null,
    checking,
    signIn,
    signUp,
    signOut
  };
}
