import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, Plus, Star } from 'lucide-react';
import {
  categories,
  clampProgress,
  coverPresets,
  projectStages,
  safeUrl,
  statuses,
  suggestedTechnologies,
  types
} from '../../lib/data.js';

export function ItemEditorModal({ item, busy, onClose, onSave }) {
  const [draft, setDraft] = useState(null);
  const [techInput, setTechInput] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (item) {
      setDraft({ ...item });
      setTechInput('');
      setError('');
    } else {
      setDraft(null);
    }
  }, [item]);

  useEffect(() => {
    if (!draft) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && !busy) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [draft, busy, onClose]);

  const setField = (key, value) => {
    setDraft((prev) => (prev ? { ...prev, [key]: value } : prev));
  };

  const toggleTech = (tech) => {
    setDraft((prev) => {
      if (!prev) return prev;
      const current = prev.technologies || [];
      const exists = current.includes(tech);
      return {
        ...prev,
        technologies: exists ? current.filter((t) => t !== tech) : [...current, tech]
      };
    });
  };

  const addCustomTech = () => {
    const clean = techInput.trim();
    if (!clean || !draft) return;
    if (!draft.technologies.includes(clean)) {
      setField('technologies', [...draft.technologies, clean]);
    }
    setTechInput('');
  };

  const handleStatusChange = (nextStatus) => {
    setDraft((prev) => {
      if (!prev) return prev;
      let nextProgress = prev.progress;
      if (nextStatus === 'Completado') nextProgress = 100;
      else if (nextStatus === 'Pendiente' && prev.progress === 100) nextProgress = 0;
      else if (nextStatus === 'En progreso' && (prev.progress === 0 || prev.progress === 100)) nextProgress = 50;
      return { ...prev, status: nextStatus, progress: nextProgress };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!draft) return;
    const title = draft.title.trim();
    const url = safeUrl(draft.url || '');
    const cover = draft.cover_url?.startsWith('preset:')
      ? draft.cover_url
      : safeUrl(draft.cover_url || '');

    if (!title) {
      setError('Escribe un título para continuar.');
      return;
    }
    if (url === null || (!url && draft.kind === 'resource')) {
      setError('Ingresa un enlace HTTP o HTTPS válido para el recurso.');
      return;
    }
    if (cover === null) {
      setError('La URL de portada debe comenzar con http:// o https://.');
      return;
    }

    setError('');
    await onSave({
      ...draft,
      title,
      url: url || '',
      cover_url: cover || 'preset:skyfall',
      progress: clampProgress(draft.progress),
      notes: String(draft.notes || '').trim()
    });
  };

  return (
    <AnimatePresence>
      {draft && (
        <motion.div
          className="overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget && !busy) onClose();
          }}
        >
          <motion.section
            role="dialog"
            aria-modal="true"
            aria-labelledby="editor-modal-title"
            className="modal-panel"
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.2 }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
              <div>
                <p className="eyebrow">EDITOR DEL WORKSPACE</p>
                <h2 id="editor-modal-title" className="panel-title">
                  {draft.id ? 'Editar' : 'Nuevo'} {draft.kind === 'project' ? 'proyecto' : 'recurso'}
                </h2>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={onClose}
                disabled={busy}
                aria-label="Cerrar editor"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {!draft.id && (
                <div className="segmented" role="group" aria-label="Tipo de registro">
                  <button
                    type="button"
                    className={`segmented-btn ${draft.kind === 'resource' ? 'active' : ''}`}
                    onClick={() =>
                      setDraft((d) => ({ ...d, kind: 'resource', type: 'Documentación' }))
                    }
                  >
                    Recurso educativo
                  </button>
                  <button
                    type="button"
                    className={`segmented-btn ${draft.kind === 'project' ? 'active' : ''}`}
                    onClick={() =>
                      setDraft((d) => ({ ...d, kind: 'project', type: 'Proyecto' }))
                    }
                  >
                    Proyecto
                  </button>
                </div>
              )}

              <label className="field">
                <span className="field-label">Título *</span>
                <input
                  className="input"
                  autoFocus
                  required
                  maxLength={120}
                  placeholder={draft.kind === 'project' ? 'Ej. ConnectLab Studio' : 'Ej. React · Hooks avanzados'}
                  value={draft.title}
                  onChange={(e) => setField('title', e.target.value)}
                />
              </label>

              <label className="field">
                <span className="field-label">
                  Enlace o repositorio {draft.kind === 'project' ? '(opcional)' : '*'}
                </span>
                <input
                  className="input"
                  type="url"
                  required={draft.kind === 'resource'}
                  placeholder="https://..."
                  value={draft.url}
                  onChange={(e) => setField('url', e.target.value)}
                />
              </label>

              <div className="form-2col">
                <label className="field">
                  <span className="field-label">Categoría</span>
                  <select
                    className="select"
                    value={draft.category}
                    onChange={(e) => setField('category', e.target.value)}
                  >
                    {categories.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </label>

                {draft.kind === 'resource' ? (
                  <label className="field">
                    <span className="field-label">Tipo de recurso</span>
                    <select
                      className="select"
                      value={draft.type}
                      onChange={(e) => setField('type', e.target.value)}
                    >
                      {types.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </label>
                ) : (
                  <label className="field">
                    <span className="field-label">Etapa del proyecto</span>
                    <select
                      className="select"
                      value={draft.project_stage}
                      onChange={(e) => setField('project_stage', e.target.value)}
                    >
                      {projectStages.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </label>
                )}
              </div>

              <div className="form-2col">
                <label className="field">
                  <span className="field-label">Estado de avance</span>
                  <select
                    className="select"
                    value={draft.status}
                    onChange={(e) => handleStatusChange(e.target.value)}
                  >
                    {statuses.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="field">
                  <span className="field-label">Progreso ({draft.progress}%)</span>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={draft.progress}
                    onChange={(e) => setField('progress', Number(e.target.value))}
                    style={{ accentColor: 'var(--accent-primary)', minHeight: 40 }}
                  />
                </label>
              </div>

              <div className="field">
                <span className="field-label">Portada visual</span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {coverPresets.map((preset) => {
                    const active = draft.cover_url === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => setField('cover_url', preset.id)}
                        className={`chip-filter-btn ${active ? 'active' : ''}`}
                        style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
                      >
                        <span
                          style={{
                            width: 12,
                            height: 12,
                            borderRadius: 4,
                            background: preset.gradient,
                            display: 'inline-block'
                          }}
                        />
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="field">
                <span className="field-label">Tecnologías utilizadas</span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {suggestedTechnologies.map((tech) => {
                    const selected = draft.technologies?.includes(tech);
                    return (
                      <button
                        key={tech}
                        type="button"
                        className={`chip-filter-btn ${selected ? 'active' : ''}`}
                        onClick={() => toggleTech(tech)}
                      >
                        {tech}
                      </button>
                    );
                  })}
                </div>
                <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
                  <input
                    className="input"
                    placeholder="Agregar tecnología personalizada..."
                    value={techInput}
                    onChange={(e) => setTechInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addCustomTech();
                      }
                    }}
                  />
                  <button type="button" className="btn btn-secondary" onClick={addCustomTech}>
                    <Plus size={15} /> Añadir
                  </button>
                </div>
              </div>

              <div className="switch-row">
                <div>
                  <div style={{ fontWeight: 600, fontSize: 13 }}>Marcar como favorito</div>
                  <div className="muted-text" style={{ fontSize: 12 }}>
                    Fijar en acceso rápido y colección de favoritos
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={Boolean(draft.favorite)}
                  className="switch-pill"
                  onClick={() => setField('favorite', !draft.favorite)}
                  aria-label="Marcar como favorito"
                >
                  <span className="switch-thumb" />
                </button>
              </div>

              <label className="field">
                <span className="field-label">Notas técnicas e implementación</span>
                <textarea
                  className="textarea"
                  rows={3}
                  maxLength={1000}
                  placeholder="Describe objetivos, snippets o aprendizajes clave..."
                  value={draft.notes}
                  onChange={(e) => setField('notes', e.target.value)}
                />
              </label>

              {error && (
                <p role="alert" style={{ color: 'var(--danger)', fontSize: 13 }}>
                  {error}
                </p>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, paddingTop: 4 }}>
                <span className="muted-text" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Star size={14} /> {draft.favorite ? 'Destacado' : 'Estándar'}
                </span>
                <div style={{ display: 'flex', gap: 10 }}>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={onClose}
                    disabled={busy}
                  >
                    Cancelar
                  </button>
                  <button type="submit" className="btn btn-primary" disabled={busy}>
                    {busy ? 'Guardando…' : 'Guardar cambios'}
                  </button>
                </div>
              </div>
            </form>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
