import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BookOpen,
  Layers,
  Star,
  ChevronRight,
  ExternalLink,
  Plus
} from 'lucide-react';
import skyfallCrystal from '../assets/skyfall-crystal.png';
import { safeExternalLink } from '../lib/data.js';

export function DashboardPage({
  items,
  theme,
  busy,
  onOpenEditor,
  onFavorite,
  onStatusChange
}) {
  const resources = useMemo(() => items.filter((x) => x.kind === 'resource'), [items]);
  const projects = useMemo(() => items.filter((x) => x.kind === 'project'), [items]);
  const favorites = useMemo(() => items.filter((x) => x.favorite), [items]);

  const completedResources = useMemo(
    () => resources.filter((x) => x.status === 'Completado').length,
    [resources]
  );
  const inProgressResources = useMemo(
    () => resources.filter((x) => x.status === 'En progreso').length,
    [resources]
  );
  const pendingResources = useMemo(
    () => resources.filter((x) => x.status === 'Pendiente').length,
    [resources]
  );

  const percent = resources.length
    ? Math.round((completedResources / resources.length) * 100)
    : 0;

  const focusItem = useMemo(
    () =>
      resources.find((x) => x.status === 'En progreso') ||
      projects.find((x) => x.status === 'En progreso') ||
      resources[0] ||
      projects[0] ||
      null,
    [resources, projects]
  );

  const topCategories = useMemo(() => {
    const counts = new Map();
    for (const item of items) {
      counts.set(item.category, (counts.get(item.category) || 0) + 1);
    }
    const sorted = Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([cat]) => cat);
    return sorted.length ? sorted : ['React', 'JavaScript', 'CSS', 'Supabase'];
  }, [items]);

  const featuredResource = useMemo(
    () => resources.find((x) => x.favorite) || resources[0] || null,
    [resources]
  );

  const secondaryResources = useMemo(
    () => resources.filter((x) => x.id !== featuredResource?.id).slice(0, 2),
    [resources, featuredResource]
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}
    >
      {/* Hero */}
      <section className="bento-card hero-card">
        <div className="hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">
              <span className="dot dot-progress" />
              {theme === 'light'
                ? 'EDICIÓN CREATIVE STUDIO · ESPACIO PERSONAL'
                : 'SKYFALL EDITION · WORKSPACE DE DESARROLLO'}
            </span>

            <h1 className="hero-title">
              Las grandes ideas <span className="accent-em">cobran código</span> aquí.
            </h1>

            <p className="hero-subtitle">
              Centraliza tus recursos técnicos, convierte el aprendizaje en proyectos reales y
              domina tu stack desde un espacio rápido, curado y sincronizado.
            </p>

            <div className="hero-actions">
              <Link to="/biblioteca" className="btn btn-primary">
                <span>Explorar biblioteca</span>
                <ArrowRight size={16} />
              </Link>
              <Link to="/ruta" className="btn btn-secondary">
                <span>Ver ruta activa</span>
              </Link>
            </div>
          </div>

          {theme === 'dark' ? (
            <div className="hero-visual">
              <img
                src={skyfallCrystal}
                alt="Cristal geométrico 3D y anillos orbitales de DevHub Studio Skyfall"
              />
              <div className="hero-visual-overlay" aria-hidden="true" />
              <div className="hero-stack-badges">
                {topCategories.map((cat) => (
                  <span key={cat} className="stack-pill">
                    {cat}
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <div className="hero-visual hero-visual-editorial">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                <span className="font-mono-label" style={{ color: '#ffb4a4' }}>
                  EN FOCO AHORA
                </span>
                <span className="font-mono-label" style={{ opacity: 0.7 }}>
                  {items.length} registros
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, width: '100%' }}>
                <div>
                  <h2 className="font-display" style={{ fontSize: '1.5rem', marginBottom: 6 }}>
                    {focusItem ? focusItem.title : 'Comienza tu biblioteca'}
                  </h2>
                  <p style={{ fontSize: 13, color: '#c9c4b8' }}>
                    {focusItem
                      ? `${focusItem.category} · ${focusItem.status} (${focusItem.progress}%)`
                      : 'Agrega tu primer recurso o proyecto para activar tu ruta.'}
                  </p>
                </div>

                <svg
                  width="96"
                  height="96"
                  viewBox="0 0 120 120"
                  fill="none"
                  aria-hidden="true"
                  style={{ flex: 'none' }}
                >
                  <circle cx="60" cy="60" r="48" stroke="#f6f4ef" strokeOpacity="0.28" strokeDasharray="3 3" />
                  <rect x="26" y="26" width="68" height="68" stroke="#f6f4ef" strokeOpacity="0.55" />
                  <ellipse cx="60" cy="60" rx="44" ry="16" transform="rotate(30 60 60)" stroke="#f6f4ef" strokeOpacity="0.8" />
                  <ellipse cx="60" cy="60" rx="44" ry="16" transform="rotate(-30 60 60)" stroke="#f6f4ef" strokeOpacity="0.8" />
                  <circle cx="60" cy="60" r="6" stroke="#d9482b" strokeWidth="2" />
                </svg>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', paddingTop: 12, borderTop: '1px solid rgba(255,255,255,0.14)' }}>
                <span className="font-mono-label" style={{ color: '#c9c4b8' }}>
                  {topCategories.join(' · ')}
                </span>
                {focusItem && (
                  <Link
                    to={`/detalle/${focusItem.id}`}
                    className="font-mono-label"
                    style={{ color: '#f6f4ef', textDecoration: 'underline' }}
                  >
                    Continuar →
                  </Link>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Bento Row 1: Ritmo de aprendizaje + Resumen */}
      <section className="bento-grid">
        <div
          className="bento-card bento-card-interactive col-7"
          style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 18 }}
        >
          <div className="panel-head">
            <div>
              <p className="eyebrow">01 / CRECIMIENTO</p>
              <h2 className="panel-title">Ritmo de aprendizaje</h2>
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
              <span className="big-percent">{percent}%</span>
              <span className="font-mono-label muted-text">completado</span>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="progress-track" aria-label={`Progreso de recursos: ${percent}%`}>
              <div className="progress-fill" style={{ width: `${percent}%` }} />
            </div>
            <div className="progress-legend">
              <span className="legend-item">
                <span className="dot dot-complete" /> Completado: <strong>{completedResources}</strong>
              </span>
              <span className="legend-item">
                <span className="dot dot-progress" /> En progreso: <strong>{inProgressResources}</strong>
              </span>
              <span className="legend-item">
                <span className="dot dot-pending" /> Pendiente: <strong>{pendingResources}</strong>
              </span>
            </div>
          </div>

          {focusItem ? (
            <div className="focus-banner">
              <div>
                <p className="eyebrow" style={{ marginBottom: 4 }}>
                  ENFOQUE INMEDIATO
                </p>
                <div style={{ fontWeight: 600 }}>
                  {focusItem.title}{' '}
                  <span className="muted-text">
                    ({focusItem.type} · {focusItem.status})
                  </span>
                </div>
              </div>
              <Link to={`/detalle/${focusItem.id}`} className="btn btn-secondary btn-sm">
                <span>Retomar</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          ) : (
            <div className="focus-banner">
              <span className="muted-text">Aún no tienes recursos registrados.</span>
              <button type="button" className="btn btn-primary btn-sm" onClick={() => onOpenEditor('resource')}>
                <Plus size={14} /> Crear recurso
              </button>
            </div>
          )}
        </div>

        <div
          className="bento-card bento-card-interactive col-5"
          style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 18 }}
        >
          <div className="panel-head">
            <div>
              <p className="eyebrow">02 / TELEMETRÍA</p>
              <h2 className="panel-title">Resumen de actividad</h2>
            </div>
            <Link to="/ruta" className="font-mono-label" style={{ color: 'var(--accent-text)' }}>
              Mapa →
            </Link>
          </div>

          <div className="metrics-grid">
            <Link to="/biblioteca" className="metric-box">
              <BookOpen size={18} style={{ color: 'var(--accent-text)' }} />
              <span className="metric-value">{resources.length}</span>
              <span className="font-mono-label muted-text">Recursos</span>
            </Link>

            <Link to="/proyectos" className="metric-box">
              <Layers size={18} style={{ color: 'var(--accent-secondary)' }} />
              <span className="metric-value">{projects.length}</span>
              <span className="font-mono-label muted-text">Proyectos</span>
            </Link>

            <Link to="/favoritos" className="metric-box">
              <Star size={18} style={{ color: 'var(--accent-tertiary)' }} />
              <span className="metric-value">{favorites.length}</span>
              <span className="font-mono-label muted-text">Favoritos</span>
            </Link>
          </div>

          <p className="muted-text" style={{ fontSize: 12 }}>
            Datos reales sincronizados en tu espacio personal de aprendizaje y construcción.
          </p>
        </div>
      </section>

      {/* Bento Row 2: Proyectos recientes + Biblioteca curada */}
      <section className="bento-grid">
        <div
          className="bento-card bento-card-interactive col-5"
          style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
        >
          <div className="panel-head">
            <div>
              <p className="eyebrow">03 / EN CONSTRUCCIÓN</p>
              <h2 className="panel-title">Proyectos recientes</h2>
            </div>
            <Link to="/proyectos" className="font-mono-label" style={{ color: 'var(--accent-text)' }}>
              Ver todos
            </Link>
          </div>

          {projects.length ? (
            <ol className="project-list">
              {projects.slice(0, 4).map((project, idx) => (
                <li key={project.id}>
                  <Link to={`/detalle/${project.id}`} className="project-row">
                    <span className="project-row-main">
                      <span className="index-num">{String(idx + 1).padStart(2, '0')}</span>
                      <span style={{ minWidth: 0 }}>
                        <span className="project-row-title" style={{ display: 'block' }}>
                          {project.title}
                        </span>
                        <span className="font-mono-label muted-text">
                          {project.category} · {project.project_stage}
                        </span>
                      </span>
                    </span>
                    <ChevronRight size={16} style={{ color: 'var(--ink-muted)', flex: 'none' }} />
                  </Link>
                </li>
              ))}
            </ol>
          ) : (
            <p className="muted-text">
              Todavía no hay proyectos.{' '}
              <button
                type="button"
                onClick={() => onOpenEditor('project')}
                style={{ color: 'var(--accent-text)', textDecoration: 'underline' }}
              >
                Crear primero
              </button>
            </p>
          )}
        </div>

        <div
          className="bento-card bento-card-interactive col-7"
          style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
        >
          <div className="panel-head">
            <div>
              <p className="eyebrow">04 / BIBLIOTECA CURADA</p>
              <h2 className="panel-title">Recursos destacados</h2>
            </div>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => onOpenEditor('resource')}
            >
              <Plus size={14} /> Agregar
            </button>
          </div>

          {featuredResource ? (
            <>
              <div
                style={{
                  padding: 16,
                  borderRadius: 'var(--radius-lg)',
                  background: 'var(--bg-canvas-lowest)',
                  border: '1px solid var(--border-strong)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 14
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0, flex: 1 }}>
                  <div className="chip-row">
                    <span className="chip chip-accent">{featuredResource.type}</span>
                    <span className="chip">{featuredResource.status}</span>
                  </div>
                  <Link to={`/detalle/${featuredResource.id}`} className="item-title">
                    {featuredResource.title}
                  </Link>
                  <p className="muted-text" style={{ fontSize: 12 }}>
                    {featuredResource.notes || featuredResource.category}
                  </p>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <button
                    type="button"
                    className={`icon-btn ${featuredResource.favorite ? 'liked' : ''}`}
                    disabled={busy}
                    onClick={() => onFavorite(featuredResource)}
                    aria-label={featuredResource.favorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
                  >
                    <Star size={16} fill={featuredResource.favorite ? 'currentColor' : 'none'} />
                  </button>
                  {safeExternalLink(featuredResource.url) && (
                    <a
                      href={safeExternalLink(featuredResource.url)}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-primary btn-sm"
                    >
                      <span>Abrir</span>
                      <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              </div>

              {secondaryResources.length > 0 && (
                <div className="form-2col">
                  {secondaryResources.map((res) => (
                    <div
                      key={res.id}
                      style={{
                        padding: 14,
                        borderRadius: 'var(--radius-lg)',
                        background: 'var(--bg-canvas-lowest)',
                        border: '1px solid var(--border-subtle)',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        gap: 10
                      }}
                    >
                      <div>
                        <span className="chip" style={{ marginBottom: 8 }}>
                          {res.category} · {res.status}
                        </span>
                        <Link
                          to={`/detalle/${res.id}`}
                          style={{ display: 'block', fontWeight: 600, fontSize: 15 }}
                        >
                          {res.title}
                        </Link>
                      </div>

                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                        <select
                          aria-label={`Estado de ${res.title}`}
                          className="status-select"
                          style={{ maxWidth: 140 }}
                          value={res.status}
                          disabled={busy}
                          onChange={(e) => onStatusChange(res, e.target.value)}
                        >
                          <option value="Pendiente">Pendiente</option>
                          <option value="En progreso">En progreso</option>
                          <option value="Completado">Completado</option>
                        </select>
                        <Link
                          to={`/detalle/${res.id}`}
                          className="font-mono-label"
                          style={{ color: 'var(--accent-text)' }}
                        >
                          Ver →
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          ) : (
            <p className="muted-text">Agrega tu primer recurso para poblar tu biblioteca curada.</p>
          )}
        </div>
      </section>
    </motion.div>
  );
}
