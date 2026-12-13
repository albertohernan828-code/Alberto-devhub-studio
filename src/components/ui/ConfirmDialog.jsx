import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Trash2, X } from 'lucide-react';

export function ConfirmDialog({ item, busy, onCancel, onConfirm }) {
  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && !busy) onCancel();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, busy, onCancel]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget && !busy) onCancel();
          }}
        >
          <motion.section
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirm-delete-title"
            className="modal-panel modal-panel-sm"
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 6 }}
            transition={{ duration: 0.18 }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--danger-bg)',
                    border: '1px solid var(--danger-border)',
                    color: 'var(--danger)',
                    display: 'grid',
                    placeItems: 'center',
                    flex: 'none'
                  }}
                >
                  <Trash2 size={18} />
                </div>
                <div>
                  <p className="eyebrow" style={{ color: 'var(--danger)' }}>
                    ACCIÓN IRREVERSIBLE
                  </p>
                  <h2 id="confirm-delete-title" className="panel-title">
                    Eliminar «{item.title}»
                  </h2>
                </div>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={onCancel}
                disabled={busy}
                aria-label="Cerrar diálogo"
              >
                <X size={16} />
              </button>
            </div>

            <p className="muted-text" style={{ lineHeight: 1.6 }}>
              Este {item.kind === 'project' ? 'proyecto' : 'recurso'} y sus notas técnicas se eliminarán
              permanentemente de tu espacio. Esta acción no se puede deshacer.
            </p>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, paddingTop: 4 }}>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onCancel}
                disabled={busy}
              >
                Cancelar
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={() => onConfirm(item)}
                disabled={busy}
                autoFocus
              >
                {busy ? 'Eliminando…' : 'Eliminar definitivamente'}
              </button>
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
