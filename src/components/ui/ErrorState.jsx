import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

export function ErrorState({
  title = 'No pudimos cargar tus datos',
  message,
  onRetry
}) {
  return (
    <div className="state-box state-box-error" role="alert">
      <div className="state-icon">
        <AlertTriangle size={24} />
      </div>
      <h2 className="panel-title">{title}</h2>
      <p className="muted-text" style={{ maxWidth: '48ch' }}>
        {message || 'Ocurrió un problema al conectar con Supabase. Verifica tu conexión e inténtalo de nuevo.'}
      </p>
      {onRetry && (
        <button type="button" className="btn btn-primary" onClick={onRetry}>
          <RefreshCw size={15} />
          <span>Reintentar conexión</span>
        </button>
      )}
    </div>
  );
}
