import React, { useCallback, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import './styles/app.css';
import { emptyItem } from './lib/data.js';
import { useTheme } from './hooks/useTheme.js';
import { useAuth } from './hooks/useAuth.js';
import { useWorkspace } from './hooks/useWorkspace.js';
import { AppShell } from './components/layout/AppShell.jsx';
import { CommandPalette } from './components/modals/CommandPalette.jsx';
import { ItemEditorModal } from './components/modals/ItemEditorModal.jsx';
import { ConfirmDialog } from './components/ui/ConfirmDialog.jsx';
import { ToastStack } from './components/ui/ToastStack.jsx';
import { DashboardSkeleton } from './components/ui/Skeletons.jsx';
import { ErrorState } from './components/ui/ErrorState.jsx';
import { EmptyState } from './components/ui/EmptyState.jsx';
import { DashboardPage } from './pages/DashboardPage.jsx';
import { CollectionPage } from './pages/CollectionPage.jsx';
import { LearningPathPage } from './pages/LearningPathPage.jsx';
import { ItemDetailPage } from './pages/ItemDetailPage.jsx';
import { ProfilePage } from './pages/ProfilePage.jsx';
import { AuthPage } from './pages/AuthPage.jsx';
import { useNavigate } from 'react-router-dom';

function AppContent() {
  const location = useLocation();
  const navigate = useNavigate();

  const [toasts, setToasts] = useState([]);
  const [editorItem, setEditorItem] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [cmdOpen, setCmdOpen] = useState(false);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const notify = useCallback(
    (text, error = false) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { id, text, error }]);
      setTimeout(() => dismissToast(id), 4500);
    },
    [dismissToast]
  );

  const {
    theme,
    setTheme,
    toggleTheme,
    reducedMotion,
    setReducedMotion,
    compactDensity,
    setCompactDensity,
    syncFromProfile
  } = useTheme();

  const { configured, session, user, userId, checking, signIn, signUp, signOut } = useAuth(notify);

  const { items, profile, loading, error, busy, save, remove, updateProfile, retry, exportJson } =
    useWorkspace({
      user,
      userId,
      notify,
      onProfileLoaded: syncFromProfile
    });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleStatusChange = useCallback(
    (item, nextStatus) => {
      let nextProgress = item.progress;
      if (nextStatus === 'Completado') nextProgress = 100;
      else if (nextStatus === 'Pendiente') nextProgress = 0;
      else if (nextStatus === 'En progreso' && (item.progress === 0 || item.progress === 100)) {
        nextProgress = 50;
      }
      save({ ...item, status: nextStatus, progress: nextProgress });
    },
    [save]
  );

  const handleStageChange = useCallback(
    (item, nextStage) => {
      save({ ...item, project_stage: nextStage });
    },
    [save]
  );

  const handleFavorite = useCallback(
    (item) => {
      save({ ...item, favorite: !item.favorite });
    },
    [save]
  );

  const handleConfirmDelete = async (target) => {
    const ok = await remove(target);
    if (ok) {
      setDeleteTarget(null);
      if (location.pathname === `/detalle/${target.id}`) {
        navigate(target.kind === 'project' ? '/proyectos' : '/biblioteca');
      }
    }
  };

  if (checking) {
    return (
      <MotionConfig reducedMotion={reducedMotion ? 'always' : 'user'}>
        <div className="studio-canvas auth-page">
          <div style={{ width: 'min(100%, 720px)' }}>
            <DashboardSkeleton />
          </div>
        </div>
      </MotionConfig>
    );
  }

  if (configured && !session) {
    return (
      <MotionConfig reducedMotion={reducedMotion ? 'always' : 'user'}>
        <AuthPage
          theme={theme}
          onToggleTheme={toggleTheme}
          onSignIn={signIn}
          onSignUp={signUp}
          notify={notify}
        />
        <ToastStack toasts={toasts} onDismiss={dismissToast} />
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion={reducedMotion ? 'always' : 'user'}>
      <AppShell
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenCommand={() => setCmdOpen(true)}
        onCreateNew={() =>
          setEditorItem(emptyItem(location.pathname === '/proyectos' ? 'project' : 'resource'))
        }
        configured={configured}
        userEmail={user?.email}
        fullName={profile.full_name}
        disabledActions={loading || Boolean(error)}
      >
        {loading ? (
          <DashboardSkeleton />
        ) : error ? (
          <ErrorState message={error} onRetry={retry} />
        ) : (
          <Routes>
            <Route
              path="/"
              element={
                <DashboardPage
                  items={items}
                  theme={theme}
                  busy={busy}
                  onOpenEditor={(kind) => setEditorItem(emptyItem(kind))}
                  onFavorite={handleFavorite}
                  onStatusChange={handleStatusChange}
                />
              }
            />
            <Route
              path="/biblioteca"
              element={
                <CollectionPage
                  key="library"
                  items={items}
                  mode="library"
                  busy={busy}
                  onOpenCreate={(kind) => setEditorItem(emptyItem(kind))}
                  onEdit={setEditorItem}
                  onDelete={setDeleteTarget}
                  onFavorite={handleFavorite}
                  onStatusChange={handleStatusChange}
                  onStageChange={handleStageChange}
                />
              }
            />
            <Route
              path="/proyectos"
              element={
                <CollectionPage
                  key="projects"
                  items={items}
                  mode="projects"
                  busy={busy}
                  onOpenCreate={(kind) => setEditorItem(emptyItem(kind))}
                  onEdit={setEditorItem}
                  onDelete={setDeleteTarget}
                  onFavorite={handleFavorite}
                  onStatusChange={handleStatusChange}
                  onStageChange={handleStageChange}
                />
              }
            />
            <Route
              path="/favoritos"
              element={
                <CollectionPage
                  key="favorites"
                  items={items}
                  mode="favorites"
                  busy={busy}
                  onOpenCreate={(kind) => setEditorItem(emptyItem(kind))}
                  onEdit={setEditorItem}
                  onDelete={setDeleteTarget}
                  onFavorite={handleFavorite}
                  onStatusChange={handleStatusChange}
                  onStageChange={handleStageChange}
                />
              }
            />
            <Route
              path="/ruta"
              element={
                <LearningPathPage
                  items={items}
                  busy={busy}
                  onOpenCreate={(kind) => setEditorItem(emptyItem(kind))}
                  onEdit={setEditorItem}
                  onDelete={setDeleteTarget}
                  onFavorite={handleFavorite}
                  onStatusChange={handleStatusChange}
                  onStageChange={handleStageChange}
                />
              }
            />
            <Route
              path="/detalle/:id"
              element={
                <ItemDetailPage
                  items={items}
                  busy={busy}
                  onSave={save}
                  onEdit={setEditorItem}
                  onDelete={setDeleteTarget}
                />
              }
            />
            <Route
              path="/perfil"
              element={
                <ProfilePage
                  profile={profile}
                  userEmail={user?.email}
                  configured={configured}
                  items={items}
                  theme={theme}
                  reducedMotion={reducedMotion}
                  compactDensity={compactDensity}
                  busy={busy}
                  onSaveProfile={updateProfile}
                  onPreviewTheme={setTheme}
                  onPreviewReducedMotion={setReducedMotion}
                  onPreviewCompact={setCompactDensity}
                  onExportJson={exportJson}
                  onSignOut={async () => {
                    try {
                      await signOut();
                      notify('Sesión cerrada correctamente.');
                    } catch (err) {
                      notify(err.message || 'No se pudo cerrar la sesión.', true);
                    }
                  }}
                />
              }
            />
            <Route
              path="*"
              element={
                <EmptyState
                  mode="search"
                  title="Página no encontrada"
                  description="La ruta solicitada no existe en DevHub Studio."
                  actionLabel="Volver al inicio"
                  onAction={() => navigate('/')}
                />
              }
            />
          </Routes>
        )}
      </AppShell>

      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        items={items}
        onCreateResource={() => setEditorItem(emptyItem('resource'))}
        onCreateProject={() => setEditorItem(emptyItem('project'))}
        onToggleTheme={toggleTheme}
      />

      <ItemEditorModal
        item={editorItem}
        busy={busy}
        onClose={() => setEditorItem(null)}
        onSave={async (draft) => {
          const saved = await save(draft);
          if (saved) setEditorItem(null);
        }}
      />

      <ConfirmDialog
        item={deleteTarget}
        busy={busy}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />

      <ToastStack toasts={toasts} onDismiss={dismissToast} />
    </MotionConfig>
  );
}

// Initialize theme early before React mounts
const savedTheme = localStorage.getItem('devhub-theme');
if (savedTheme === 'light' || savedTheme === 'dark') {
  document.documentElement.dataset.theme = savedTheme;
}

createRoot(document.getElementById('root')).render(
  <HashRouter>
    <AppContent />
  </HashRouter>
);
