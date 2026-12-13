import React from 'react';

export function CardsSkeleton({ count = 3 }) {
  return (
    <div className="cards-grid" aria-busy="true" aria-label="Cargando elementos">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="item-card" aria-hidden="true">
          <div className="skeleton" style={{ height: 112 }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
            <div className="skeleton" style={{ height: 22, width: 120 }} />
            <div className="skeleton" style={{ height: 32, width: 32 }} />
          </div>
          <div className="skeleton" style={{ height: 24, width: '78%' }} />
          <div className="skeleton" style={{ height: 36, width: '100%' }} />
          <div className="skeleton" style={{ height: 10, width: '100%' }} />
          <div className="skeleton" style={{ height: 36, width: '100%' }} />
        </div>
      ))}
    </div>
  );
}

export function DashboardSkeleton() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }} aria-busy="true" aria-label="Cargando espacio de trabajo">
      <div className="bento-card" aria-hidden="true">
        <div className="skeleton" style={{ height: 18, width: 180, marginBottom: 14 }} />
        <div className="skeleton" style={{ height: 48, width: '68%', marginBottom: 12 }} />
        <div className="skeleton" style={{ height: 20, width: '52%', marginBottom: 18 }} />
        <div style={{ display: 'flex', gap: 10 }}>
          <div className="skeleton" style={{ height: 40, width: 150 }} />
          <div className="skeleton" style={{ height: 40, width: 140 }} />
        </div>
      </div>
      <CardsSkeleton count={3} />
    </div>
  );
}
