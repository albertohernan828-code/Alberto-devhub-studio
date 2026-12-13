import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  Star,
  Pencil,
  Trash2,
  ExternalLink,
  Check,
  Plus,
  Save
} from 'lucide-react';
import { CoverVisual } from '../components/ui/ItemCard.jsx';
import { EmptyState } from '../components/ui/EmptyState.jsx';
import { projectStages, safeExternalLink, statuses } from '../lib/data.js';

export function ItemDetailPage({ items, busy, onSave, onEdit, onDelete }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const item = items.find((x) => x.id === id) || null;

  const [notesDraft, setNotesDraft] = useState('');
  const [newModTitle, setNewModTitle] = useState('');
  const [newModDuration, setNewModDuration] = useState('20 min');

  useEffect(() => {
    if (item) setNotesDraft(item.notes || '');
  }, [item]);

  if (!item) {
    return (
      <EmptyState
        mode="search"
        title="Elemento no encontrado"
        description="El recurso o proyecto que buscas no existe o fue eliminado."
        actionLabel="Volver al inicio"
        onAction={() => navigate('/')}
      />
    );
  }

  const externalHref = safeExternalLink(item.url);

  const toggleModule = async (modId) => {
    const nextModules = (item.modules || []).map((m) =>
      m.id === modId ? { ...m, completed: !m.completed } : m
    );
    const doneCount = nextModules.filter((m) => m.completed).length;
    const nextProgress = nextModules.length
      ? Math.round((doneCount / nextModules.length) * 100)
      : item.progress;
    const nextStatus =
      nextModules.length > 0
        ? doneCount === nextModules.length
          ? 'Completado'
          : doneCount > 0
            ? 'En progreso'
            : 'Pendiente'
        : item.status;

    await onSave({
      ...item,
      modules: nextModules,
      progress: nextProgress,
      status: nextStatus
    });
  };

  const addModule = async (e) => {
    e.preventDefault();
    const title = newModTitle.trim();
    if (!title) return;
    const nextModules = [
      ...(item.modules || []),
      {
        id: `mod-${Date.now()}`,
        title,
        group: item.kind === 'project' ? 'Hito' : 'Módulo',
        duration: newModDuration.trim() || '20 min',
        completed: false
      }
    ];
    const doneCount = nextModules.filter((m) => m.completed).length;
    const nextProgress = Math.round((doneCount / nextModules.length) * 100);
    setNewModTitle('');
    await onSave({ ...item, modules: nextModules, progress: nextProgress });
  };

  const removeModule = async (modId) => {
    const nextModules = (item.modules || []).filter((m) => m.id !== modId);
    const doneCount = nextModules.filter((m) => m.completed).length;
    const nextProgress = nextModules.length
      ? Math.round((doneCount / nextModules.length) * 100)
      : item.progress;
    await onSave({ ...item, modules: nextModules, progress: nextProgress });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24 }}
      style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
        <Link
          to={item.kind === 'project' ? '/proyectos' : '/biblioteca'}
          className="btn btn-secondary btn-sm"
        >
          <ArrowLeft size={15} />
          <span>Volver a {item.kind === 'project' ? 'Proyectos' : 'Biblioteca'}</span>
        </Link>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button
            type="button"
            className={`icon-btn ${item.favorite ? 'liked' : ''}`}
            disabled={busy}
            onClick={() => onSave({ ...item, favorite: !item.favorite })}
            aria-label={item.favorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
          >
            <Star size={17} fill={item.favorite ? 'currentColor' : 'none'} />
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            disabled={busy}
            onClick={() => onEdit(item)}
          >
            <Pencil size={14} /> Editar
          </button>
          <button
            type="button"
            className="btn btn-danger btn-sm"
            disabled={busy}
            onClick={() => onDelete(item)}
          >
            <Trash2 size={14} /> Eliminar
          </button>
        </div>
      </div>

      {/* Header card */}
      <section className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <CoverVisual coverUrl={item.cover_url} category={item.category} kind={item.kind} />

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 1, minWidth: 240 }}>
            <div className="chip-row">
              <span className="chip chip-accent">{item.category}</span>
              <span className="chip">{item.type}</span>
              <span className="chip">{item.status}</span>
              {item.kind === 'project' && <span className="chip">{item.project_stage}</span>}
            </div>
            <h1 className="page-title">{item.title}</h1>

            {item.technologies?.length > 0 && (
              <div className="chip-row">
                {item.technologies.map((tech) => (
                  <span key={tech} className="chip">
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {externalHref && (
              <a
                href={externalHref}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                <span>Abrir recurso</span>
                <ExternalLink size={15} />
              </a>
            )}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="font-mono-label muted-text">PROGRESO GENERAL</span>
            <span className="font-mono-label" style={{ color: 'var(--accent-text)' }}>
              {item.progress}% completado
            </span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${item.progress}%` }} />
          </div>
        </div>
      </section>

      <div className="detail-grid">
        {/* Modules & Lessons */}
        <section className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="panel-head">
            <div>
              <p className="eyebrow">ESTRUCTURA DE AVANCE</p>
              <h2 className="panel-title">
                {item.kind === 'project' ? 'Hitos y entregables' : 'Módulos y lecciones'}
              </h2>
            </div>
            <span className="chip">
              {(item.modules || []).filter((m) => m.completed).length} / {(item.modules || []).length}
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {(item.modules || []).length ? (
              item.modules.map((mod) => (
                <div key={mod.id} className={`module-row ${mod.completed ? 'done' : ''}`}>
                  <button
                    type="button"
                    onClick={() => toggleModule(mod.id)}
                    disabled={busy}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      textAlign: 'left',
                      flex: 1,
                      minWidth: 0
                    }}
                  >
                    <span className="module-check" aria-hidden="true">
                      {mod.completed && <Check size={14} />}
                    </span>
                    <span style={{ minWidth: 0 }}>
                      <span
                        style={{
                          display: 'block',
                          fontWeight: 600,
                          textDecoration: mod.completed ? 'line-through' : 'none',
                          opacity: mod.completed ? 0.72 : 1,
                          overflowWrap: 'anywhere'
                        }}
                      >
                        {mod.title}
                      </span>
                      <span className="font-mono-label muted-text">
                        {mod.group} · {mod.duration}
                      </span>
                    </span>
                  </button>

                  <button
                    type="button"
                    className="icon-btn danger"
                    style={{ width: 30, height: 30 }}
                    disabled={busy}
                    onClick={() => removeModule(mod.id)}
                    aria-label={`Eliminar módulo ${mod.title}`}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))
            ) : (
              <p className="muted-text">
                No hay módulos registrados todavía. Agrega pasos o lecciones para medir tu avance automáticamente.
              </p>
            )}
          </div>

          <form onSubmit={addModule} style={{ display: 'flex', flexWrap: 'wrap', gap: 8, paddingTop: 6 }}>
            <input
              className="input"
              style={{ flex: '1 1 200px' }}
              placeholder="Nuevo módulo o hito..."
              value={newModTitle}
              onChange={(e) => setNewModTitle(e.target.value)}
            />
            <input
              className="input"
              style={{ width: 100 }}
              placeholder="20 min"
              value={newModDuration}
              onChange={(e) => setNewModDuration(e.target.value)}
            />
            <button type="submit" className="btn btn-secondary" disabled={busy || !newModTitle.trim()}>
              <Plus size={15} /> Añadir
            </button>
          </form>
        </section>

        {/* Estado & Notas */}
        <section className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <p className="eyebrow">CONTROL Y APUNTES</p>
            <h2 className="panel-title">Estado y notas personales</h2>
          </div>

          <div className="form-2col">
            <label className="field">
              <span className="field-label">Estado</span>
              <select
                className="select"
                value={item.status}
                disabled={busy}
                onChange={(e) => {
                  const status = e.target.value;
                  const progress =
                    status === 'Completado' ? 100 : status === 'Pendiente' ? 0 : Math.max(item.progress, 50);
                  onSave({ ...item, status, progress });
                }}
              >
                {statuses.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>

            {item.kind === 'project' && (
              <label className="field">
                <span className="field-label">Etapa</span>
                <select
                  className="select"
                  value={item.project_stage}
                  disabled={busy}
                  onChange={(e) => onSave({ ...item, project_stage: e.target.value })}
                >
                  {projectStages.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </label>
            )}
          </div>

          <label className="field">
            <span className="field-label">Notas técnicas y snippets</span>
            <textarea
              className="textarea"
              rows={6}
              maxLength={1000}
              value={notesDraft}
              onChange={(e) => setNotesDraft(e.target.value)}
              placeholder="Anota aprendizajes clave, comandos o decisiones de arquitectura..."
            />
          </label>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
            <span className="font-mono-label muted-text">
              Actualizado: {new Date(item.updated_at).toLocaleDateString('es-ES')}
            </span>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              disabled={busy || notesDraft.trim() === (item.notes || '').trim()}
              onClick={() => onSave({ ...item, notes: notesDraft.trim() })}
            >
              <Save size={14} /> Guardar notas
            </button>
          </div>
        </section>
      </div>
    </motion.div>
  );
}
