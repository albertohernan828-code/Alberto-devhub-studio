import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  BookOpen,
  Layers,
  Star,
  ExternalLink,
  Pencil,
  Trash2,
  ArrowUpRight
} from 'lucide-react';
import {
  coverPresets,
  projectStages,
  safeExternalLink,
  safeUrl,
  statuses
} from '../../lib/data.js';

export function CoverVisual({ coverUrl, category, kind }) {
  const preset = coverPresets.find((p) => p.id === coverUrl);
  const safeImg = !preset && coverUrl ? safeUrl(coverUrl) : '';

  if (safeImg) {
    return (
      <div className="item-cover">
        <img src={safeImg} alt="" loading="lazy" />
      </div>
    );
  }

  const activePreset = preset || coverPresets[kind === 'project' ? 0 : 1];
  return (
    <div className="item-cover">
      <div className="item-cover-preset" style={{ background: activePreset.gradient }}>
        <span>{category}</span>
      </div>
    </div>
  );
}

export function ItemCard({
  item,
  busy,
  onEdit,
  onDelete,
  onFavorite,
  onStatusChange,
  onStageChange,
  showCover = true
}) {
  const externalHref = safeExternalLink(item.url);
  const statusClass =
    item.status === 'Completado'
      ? 'chip-success'
      : item.status === 'En progreso'
        ? 'chip-accent'
        : '';

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.22 }}
      className="item-card"
    >
      {showCover && (
        <CoverVisual coverUrl={item.cover_url} category={item.category} kind={item.kind} />
      )}

      <div className="item-top">
        <div className="chip-row">
          <span className="chip">
            {item.kind === 'project' ? <Layers size={12} /> : <BookOpen size={12} />}
            {item.category}
          </span>
          <span className={`chip ${statusClass}`}>
            {item.kind === 'project' ? item.project_stage : item.type}
          </span>
        </div>

        <button
          type="button"
          className={`icon-btn ${item.favorite ? 'liked' : ''}`}
          onClick={() => onFavorite(item)}
          disabled={busy}
          aria-label={item.favorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
          title={item.favorite ? 'En favoritos' : 'Guardar en favoritos'}
        >
          <Star size={16} fill={item.favorite ? 'currentColor' : 'none'} />
        </button>
      </div>

      <Link to={`/detalle/${item.id}`} className="item-title-btn">
        <h3 className="item-title">{item.title}</h3>
      </Link>

      <p className="item-notes">{item.notes || 'Sin notas técnicas registradas.'}</p>

      {item.technologies?.length > 0 && (
        <div className="chip-row" aria-label="Tecnologías">
          {item.technologies.slice(0, 4).map((tech) => (
            <span key={tech} className="chip">
              {tech}
            </span>
          ))}
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontFamily: 'var(--font-mono)',
            fontSize: '11px',
            color: 'var(--ink-muted)'
          }}
        >
          <span>Progreso</span>
          <span>{item.progress}%</span>
        </div>
        <div className="progress-track" aria-hidden="true">
          <div className="progress-fill" style={{ width: `${item.progress}%` }} />
        </div>
      </div>

      <div className="item-controls">
        <label className="sr-only" htmlFor={`status-${item.id}`}>
          Estado de {item.title}
        </label>
        <select
          id={`status-${item.id}`}
          className="status-select"
          value={item.status}
          disabled={busy}
          onChange={(e) => onStatusChange(item, e.target.value)}
        >
          {statuses.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        {item.kind === 'project' && onStageChange && (
          <>
            <label className="sr-only" htmlFor={`stage-${item.id}`}>
              Etapa de {item.title}
            </label>
            <select
              id={`stage-${item.id}`}
              className="status-select"
              value={item.project_stage}
              disabled={busy}
              onChange={(e) => onStageChange(item, e.target.value)}
            >
              {projectStages.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </>
        )}
      </div>

      <div className="item-footer">
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Link
            to={`/detalle/${item.id}`}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              fontWeight: 600,
              color: 'var(--accent-text)'
            }}
          >
            Detalle <ArrowUpRight size={14} />
          </Link>

          {externalHref && (
            <a
              href={externalHref}
              target="_blank"
              rel="noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                fontFamily: 'var(--font-mono)',
                fontSize: '11px',
                color: 'var(--ink-secondary)'
              }}
            >
              Abrir <ExternalLink size={13} />
            </a>
          )}
        </div>

        <div className="item-actions">
          <button
            type="button"
            className="icon-btn"
            style={{ width: 32, height: 32 }}
            onClick={() => onEdit(item)}
            disabled={busy}
            aria-label={`Editar ${item.title}`}
            title="Editar"
          >
            <Pencil size={15} />
          </button>
          <button
            type="button"
            className="icon-btn danger"
            style={{ width: 32, height: 32 }}
            onClick={() => onDelete(item)}
            disabled={busy}
            aria-label={`Eliminar ${item.title}`}
            title="Eliminar"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
