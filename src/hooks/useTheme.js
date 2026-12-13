import { useEffect, useState, useCallback } from 'react';

const THEME_KEY = 'devhub-theme';

export function useTheme(initialPrefs = {}) {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
    return initialPrefs.visual_theme === 'light' ? 'light' : 'dark';
  });

  const [reducedMotion, setReducedMotion] = useState(Boolean(initialPrefs.reduced_motion));
  const [compactDensity, setCompactDensity] = useState(Boolean(initialPrefs.compact_density));

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem(THEME_KEY, theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'light' ? '#f6f4ef' : '#090a0f');
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.dataset.reducedMotion = reducedMotion ? 'true' : 'false';
  }, [reducedMotion]);

  useEffect(() => {
    document.documentElement.dataset.density = compactDensity ? 'compact' : 'comfortable';
  }, [compactDensity]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const syncFromProfile = useCallback((profile) => {
    if (!profile) return;
    if (profile.visual_theme === 'light' || profile.visual_theme === 'dark') {
      setTheme(profile.visual_theme);
    }
    setReducedMotion(Boolean(profile.reduced_motion));
    setCompactDensity(Boolean(profile.compact_density));
  }, []);

  return {
    theme,
    setTheme,
    toggleTheme,
    reducedMotion,
    setReducedMotion,
    compactDensity,
    setCompactDensity,
    syncFromProfile
  };
}
