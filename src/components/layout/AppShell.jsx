import React from 'react';
import { NavLink, useLocation, Link } from 'react-router-dom';
import {
  Home,
  BookOpen,
  Layers,
  Star,
  Route as RouteIcon,
  Search,
  Plus,
  Sun,
  Moon,
  User,
  Code2
} from 'lucide-react';

const navItems = [
  { to: '/', label: 'Inicio', shortLabel: 'Inicio', icon: Home },
  { to: '/biblioteca', label: 'Biblioteca', shortLabel: 'Biblioteca', icon: BookOpen },
  { to: '/proyectos', label: 'Proyectos', shortLabel: 'Proyectos', icon: Layers },
  { to: '/favoritos', label: 'Favoritos', shortLabel: 'Favoritos', icon: Star },
  { to: '/ruta', label: 'Ruta de aprendizaje', shortLabel: 'Ruta', icon: RouteIcon }
];

export function BrandMark() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <div className="brand-icon" aria-hidden="true">
        <Code2 size={18} />
      </div>
      <div className="brand-text">
        <span className="brand-name">DevHub Studio</span>
        <span className="brand-sub">POWERED BY SKYFALL</span>
      </div>
    </div>
  );
}

export function AppShell({
  children,
  theme,
  onToggleTheme,
  onOpenCommand,
  onCreateNew,
  configured,
  userEmail,
  fullName,
  disabledActions
}) {
  const location = useLocation();
  const currentNav = navItems.find((n) => n.to === location.pathname);
  const breadcrumbLabel =
    currentNav?.label ||
    (location.pathname === '/perfil'
      ? 'Perfil'
      : location.pathname.startsWith('/detalle/')
        ? 'Detalle'
        : 'Espacio');

  const initials = (fullName || userEmail || 'DS')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('');

  return (
    <div className="studio-canvas">
      <div className="ambient-halos" aria-hidden="true">
        <div className="halo halo-1" />
        <div className="halo halo-2" />
        <div className="halo halo-3" />
      </div>

      <div className="shell">
        <aside className="sidebar" aria-label="Barra lateral">
          <div>
            <Link to="/" aria-label="DevHub Studio Inicio">
              <BrandMark />
            </Link>

            <nav className="sidebar-nav" aria-label="Navegación principal">
              {navItems.map((item) => {
                const IconComp = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                  >
                    <IconComp size={18} />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </nav>
          </div>

          <div className="sidebar-foot">
            <div className="sync-pill">
              <span
                className="dot"
                style={{
                  background: configured ? 'var(--accent-success)' : 'var(--accent-primary)'
                }}
              />
              <span>{configured ? 'Supabase en línea' : 'Modo demostración'}</span>
            </div>

            <NavLink
              to="/perfil"
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            >
              <User size={18} />
              <span>Perfil del desarrollador</span>
            </NavLink>
          </div>
        </aside>

        <div className="workspace-col">
          <header className="topbar">
            <div className="topbar-inner">
              <div className="topbar-left">
                <Link to="/" className="mobile-brand" aria-label="DevHub Studio Inicio">
                  <BrandMark />
                </Link>

                <div className="breadcrumb" aria-label="Ubicación actual">
                  <span>Mi espacio</span>
                  <span>/</span>
                  <strong>{breadcrumbLabel}</strong>
                </div>

                <button
                  type="button"
                  className="cmd-trigger"
                  onClick={onOpenCommand}
                  aria-label="Abrir buscador y comandos"
                >
                  <span className="cmd-trigger-left">
                    <Search size={15} />
                    <span>Buscar recursos, proyectos o comandos…</span>
                  </span>
                  <kbd className="kbd">⌘K</kbd>
                </button>
              </div>

              <div className="topbar-actions">
                <button
                  type="button"
                  className="icon-btn mobile-search-btn"
                  onClick={onOpenCommand}
                  aria-label="Buscar"
                >
                  <Search size={17} />
                </button>

                <button
                  type="button"
                  className="icon-btn"
                  onClick={onToggleTheme}
                  aria-label={
                    theme === 'dark'
                      ? 'Cambiar a tema claro Creative Studio'
                      : 'Cambiar a tema oscuro Skyfall'
                  }
                  title={
                    theme === 'dark' ? 'Tema claro: Creative Studio' : 'Tema oscuro: Skyfall'
                  }
                >
                  {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
                </button>

                <button
                  type="button"
                  className="btn btn-primary"
                  style={{ minHeight: 38, padding: '0 12px' }}
                  onClick={onCreateNew}
                  disabled={disabledActions}
                  aria-label="Crear nuevo recurso o proyecto"
                >
                  <Plus size={17} />
                  <span className="create-btn-label">Crear nuevo</span>
                </button>

                <Link
                  to="/perfil"
                  className="avatar-btn"
                  aria-label="Abrir perfil del desarrollador"
                  title={fullName || userEmail || 'Perfil del desarrollador'}
                >
                  {initials || 'DS'}
                </Link>
              </div>
            </div>
          </header>

          <main className="main-content">{children}</main>

          <footer className="app-footer">
            <span>DEVHUB STUDIO · POWERED BY SKYFALL</span>
            <span>APRENDE · CONSTRUYE · REPITE</span>
          </footer>
        </div>

        <nav className="bottom-nav" aria-label="Navegación móvil">
          <ul className="bottom-nav-list">
            {navItems.map((item) => {
              const IconComp = item.icon;
              return (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) => `bottom-nav-link ${isActive ? 'active' : ''}`}
                  >
                    <IconComp size={18} />
                    <span>{item.shortLabel}</span>
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
}
