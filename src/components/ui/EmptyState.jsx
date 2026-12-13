import React from 'react';
import { BookOpen, SearchX, Plus, RotateCcw } from 'lucide-react';

export function EmptyState({
  mode = 'empty',
  title,
  description,
  actionLabel,
  onAction
}) {
  const isSearch = mode === 'search';
  return (
    <div className="state-box" role="status">
      <div className="state-icon">
        {isSearch ? <SearchX size={24} /> : <BookOpen size={24} />}
      </div>
      <h2 className="panel-title">{title}</h2>
      <p className="muted-text" style={{ maxWidth: '46ch' }}>
        {description}
      </p>
      {actionLabel && onAction && (
        <button
          type="button"
          className={`btn ${isSearch ? 'btn-secondary' : 'btn-primary'}`}
          onClick={onAction}
        >
          {isSearch ? <RotateCcw size={15} /> : <Plus size={15} />}
          <span>{actionLabel}</span>
        </button>
      )}
    </div>
  );
}
