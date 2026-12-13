import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Download, LogOut, Save, ShieldCheck, Moon, Sun } from 'lucide-react';

export function ProfilePage({
  profile,
  userEmail,
  configured,
  items,
  theme,
  reducedMotion,
  compactDensity,
  busy,
  onSaveProfile,
  onPreviewTheme,
  onPreviewReducedMotion,
  onPreviewCompact,
  onExportJson,
  onSignOut
}) {
  const [fullName, setFullName] = useState(profile.full_name || '');
  const [visualTheme, setVisualTheme] = useState(theme || profile.visual_theme || 'dark');
  const [reduceMotion, setReduceMotion] = useState(reducedMotion);
  const [compact, setCompact] = useState(compactDensity);

  useEffect(() => {
    setFullName(profile.full_name || '');
    setVisualTheme(theme);
    setReduceMotion(reducedMotion);
    setCompact(compactDensity);
  }, [profile, theme, reducedMotion, compactDensity]);

  const resourcesCount = items.filter((x) => x.kind === 'resource').length;
  const projectsCount = items.filter((x) => x.kind === 'project').length;
  const favCount = items.filter((x) => x.favorite).length;

  const initials = (fullName || userEmail || 'DS')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('');

  const handleThemePick = (nextTheme) => {
    setVisualTheme(nextTheme);
    onPreviewTheme(nextTheme);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await onSaveProfile({
      ...profile,
      full_name: fullName.trim(),
      visual_theme: visualTheme,
      reduced_motion: reduceMotion,
      compact_density: compact
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24 }}
      style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}
    >
      <header className="page-header">
        <p className="eyebrow">ESPACIO PERSONAL Y PREFERENCIAS</p>
        <h1 className="page-title">
          Perfil del desarrollador<span className="accent-em">.</span>
        </h1>
      </header>

      {/* Identity Header Card */}
      <section className="bento-card" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 18 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div
            className="avatar-btn"
            style={{ width: 62, height: 62, fontSize: 20 }}
            aria-hidden="true"
          >
            {initials || 'DS'}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <h2 className="panel-title">{fullName || 'Desarrollador Studio'}</h2>
            <p className="muted-text">{userEmail || 'Modo demostración local (navegador)'}</p>
            <div className="chip-row" style={{ marginTop: 4 }}>
              <span className={`chip ${configured ? 'chip-success' : 'chip-accent'}`}>
                <ShieldCheck size={12} />
                {configured ? 'Supabase conectado · RLS activo' : 'Demo localStorage'}
              </span>
            </div>
          </div>
        </div>

        <div className="chip-row">
          <span className="chip">{resourcesCount} Recursos</span>
          <span className="chip">{projectsCount} Proyectos</span>
          <span className="chip">{favCount} Favoritos</span>
        </div>
      </section>

      <form onSubmit={handleSubmit} className="bento-grid">
        {/* Left: Personal Info & Session */}
        <section className="bento-card col-6" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <p className="eyebrow">01 / IDENTIDAD</p>
            <h2 className="panel-title">Información personal y sesión</h2>
          </div>

          <label className="field">
            <span className="field-label">Nombre completo</span>
            <input
              className="input"
              maxLength={120}
              placeholder="Tu nombre completo"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
          </label>

          <label className="field">
            <span className="field-label">Correo electrónico</span>
            <input
              className="input"
              value={userEmail || 'modo-demo@local'}
              readOnly
              disabled
            />
          </label>

          <div
            style={{
              padding: 14,
              borderRadius: 'var(--radius-md)',
              background: 'var(--bg-canvas-lowest)',
              border: '1px solid var(--border-subtle)',
              display: 'flex',
              flexDirection: 'column',
              gap: 10
            }}
          >
            <div style={{ fontWeight: 600, fontSize: 13 }}>
              {configured ? 'Sincronización privada en Supabase' : 'Persistencia local activa'}
            </div>
            <p className="muted-text" style={{ fontSize: 12 }}>
              {configured
                ? 'Tus ítems y preferencias están aislados por políticas Row Level Security vinculadas a tu cuenta.'
                : 'Al no detectar variables VITE_SUPABASE_*, tus datos se guardan localmente en este navegador.'}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <button type="button" className="btn btn-secondary btn-sm" onClick={onExportJson}>
                <Download size={14} /> Exportar respaldo JSON
              </button>
              {configured && (
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  disabled={busy}
                  onClick={onSignOut}
                >
                  <LogOut size={14} /> Cerrar sesión
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Right: Visual Preferences */}
        <section className="bento-card col-6" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <p className="eyebrow">02 / IDENTIDAD VISUAL</p>
            <h2 className="panel-title">Preferencias de tema y accesibilidad</h2>
          </div>

          <div className="theme-cards" role="radiogroup" aria-label="Tema visual">
            <button
              type="button"
              role="radio"
              aria-checked={visualTheme === 'dark'}
              className={`theme-choice ${visualTheme === 'dark' ? 'active' : ''}`}
              onClick={() => handleThemePick('dark')}
            >
              <div
                className="theme-swatch-bar"
                style={{ background: '#090a0f', border: '1px solid rgba(255,255,255,0.14)' }}
              >
                <span className="dot" style={{ background: '#a078ff', width: 12, height: 12 }} />
                <span className="dot" style={{ background: '#ec4899', width: 12, height: 12 }} />
                <span className="dot" style={{ background: '#60a5fa', width: 12, height: 12 }} />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 600 }}>
                <Moon size={15} /> Dark Mode · Skyfall
              </div>
              <span className="muted-text" style={{ fontSize: 12 }}>
                Obsidiana cinematográfica, vidrio técnico y violeta eléctrico.
              </span>
            </button>

            <button
              type="button"
              role="radio"
              aria-checked={visualTheme === 'light'}
              className={`theme-choice ${visualTheme === 'light' ? 'active' : ''}`}
              onClick={() => handleThemePick('light')}
            >
              <div
                className="theme-swatch-bar"
                style={{ background: '#F6F4EF', border: '1px solid #DDD8CE' }}
              >
                <span className="dot" style={{ background: '#141413', width: 12, height: 12 }} />
                <span className="dot" style={{ background: '#D9482B', width: 12, height: 12 }} />
                <span className="dot" style={{ background: '#1E3F35', width: 12, height: 12 }} />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 600 }}>
                <Sun size={15} /> Light Mode · Creative Studio
              </div>
              <span className="muted-text" style={{ fontSize: 12 }}>
                Editorial contemporáneo, papel alabastro, bermellón y serif expresiva.
              </span>
            </button>
          </div>

          <div className="switch-row">
            <div>
              <div style={{ fontWeight: 600, fontSize: 13 }}>Reducir animaciones</div>
              <div className="muted-text" style={{ fontSize: 12 }}>
                Respeta prefers-reduced-motion y minimiza transiciones
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={reduceMotion}
              className="switch-pill"
              onClick={() => {
                const next = !reduceMotion;
                setReduceMotion(next);
                onPreviewReducedMotion(next);
              }}
              aria-label="Reducir animaciones"
            >
              <span className="switch-thumb" />
            </button>
          </div>

          <div className="switch-row">
            <div>
              <div style={{ fontWeight: 600, fontSize: 13 }}>Densidad compacta</div>
              <div className="muted-text" style={{ fontSize: 12 }}>
                Ajusta el espaciado interno en tarjetas y paneles
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={compact}
              className="switch-pill"
              onClick={() => {
                const next = !compact;
                setCompact(next);
                onPreviewCompact(next);
              }}
              aria-label="Densidad compacta"
            >
              <span className="switch-thumb" />
            </button>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: 4 }}>
            <button type="submit" className="btn btn-primary" disabled={busy}>
              <Save size={15} />
              <span>{busy ? 'Guardando…' : 'Guardar preferencias'}</span>
            </button>
          </div>
        </section>
      </form>
    </motion.div>
  );
}
