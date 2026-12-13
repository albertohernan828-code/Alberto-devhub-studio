import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  Search,
  Home,
  BookOpen,
  Layers,
  Star,
  Route as RouteIcon,
  User,
  Plus,
  SunMoon,
  ArrowRight
} from 'lucide-react';

export function CommandPalette({
  open,
  onClose,
  items,
  onCreateResource,
  onCreateProject,
  onToggleTheme
}) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (open) setQuery('');
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const routes = useMemo(
    () => [
      { label: 'Ir a Inicio', to: '/', icon: Home },
      { label: 'Ir a Biblioteca', to: '/biblioteca', icon: BookOpen },
      { label: 'Ir a Mis proyectos', to: '/proyectos', icon: Layers },
      { label: 'Ir a Favoritos', to: '/favoritos', icon: Star },
      { label: 'Ir a Ruta de aprendizaje', to: '/ruta', icon: RouteIcon },
      { label: 'Ir a Perfil del desarrollador', to: '/perfil', icon: User }
    ],
    []
  );

  const q = query.trim().toLowerCase();

  const matchedItems = useMemo(() => {
    if (!q) return items.slice(0, 5);
    return items
      .filter((x) =>
        `${x.title} ${x.category} ${x.type} ${(x.technologies || []).join(' ')}`
          .toLowerCase()
          .includes(q)
      )
      .slice(0, 6);
  }, [items, q]);

  const matchedRoutes = useMemo(() => {
    if (!q) return routes;
    return routes.filter((r) => r.label.toLowerCase().includes(q));
  }, [routes, q]);

  const go = (to) => {
    navigate(to);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.section
            role="dialog"
            aria-modal="true"
            aria-label="Paleta de comandos"
            className="modal-panel"
            style={{ padding: 0, overflow: 'hidden' }}
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -6 }}
            transition={{ duration: 0.16 }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '14px 16px',
                borderBottom: '1px solid var(--border-subtle)'
              }}
            >
              <Search size={18} style={{ color: 'var(--accent-text)', flex: 'none' }} />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar recursos, proyectos, rutas o comandos..."
                aria-label="Buscar en DevHub Studio"
                style={{
                  border: 0,
                  background: 'transparent',
                  width: '100%',
                  outline: 'none',
                  fontSize: 14
                }}
              />
              <button type="button" className="kbd" onClick={onClose}>
                ESC
              </button>
            </div>

            <div style={{ padding: 12, maxHeight: '62dvh', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div>
                <p className="eyebrow" style={{ padding: '4px 8px', marginBottom: 4 }}>
                  ACCIONES RÁPIDAS
                </p>
                <div className="project-list">
                  <button
                    type="button"
                    className="project-row"
                    onClick={() => {
                      onClose();
                      onCreateResource();
                    }}
                  >
                    <span className="project-row-main">
                      <Plus size={16} style={{ color: 'var(--accent-text)' }} />
                      <span className="project-row-title">Nuevo recurso educativo</span>
                    </span>
                    <ArrowRight size={14} />
                  </button>
                  <button
                    type="button"
                    className="project-row"
                    onClick={() => {
                      onClose();
                      onCreateProject();
                    }}
                  >
                    <span className="project-row-main">
                      <Layers size={16} style={{ color: 'var(--accent-text)' }} />
                      <span className="project-row-title">Nuevo proyecto</span>
                    </span>
                    <ArrowRight size={14} />
                  </button>
                  <button
                    type="button"
                    className="project-row"
                    onClick={() => {
                      onToggleTheme();
                      onClose();
                    }}
                  >
                    <span className="project-row-main">
                      <SunMoon size={16} style={{ color: 'var(--accent-text)' }} />
                      <span className="project-row-title">Alternar tema Skyfall / Creative Studio</span>
                    </span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>

              {matchedItems.length > 0 && (
                <div>
                  <p className="eyebrow" style={{ padding: '4px 8px', marginBottom: 4 }}>
                    RECURSOS Y PROYECTOS
                  </p>
                  <div className="project-list">
                    {matchedItems.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        className="project-row"
                        onClick={() => go(`/detalle/${item.id}`)}
                      >
                        <span className="project-row-main">
                          {item.kind === 'project' ? <Layers size={15} /> : <BookOpen size={15} />}
                          <span className="project-row-title">{item.title}</span>
                        </span>
                        <span className="chip">{item.category}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {matchedRoutes.length > 0 && (
                <div>
                  <p className="eyebrow" style={{ padding: '4px 8px', marginBottom: 4 }}>
                    NAVEGACIÓN
                  </p>
                  <div className="project-list">
                    {matchedRoutes.map((route) => {
                      const IconComp = route.icon;
                      return (
                        <button
                          key={route.to}
                          type="button"
                          className="project-row"
                          onClick={() => go(route.to)}
                        >
                          <span className="project-row-main">
                            <IconComp size={15} />
                            <span className="project-row-title">{route.label}</span>
                          </span>
                          <ArrowRight size={14} />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
