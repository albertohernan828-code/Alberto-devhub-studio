import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Plus, Search } from 'lucide-react';
import { statuses } from '../lib/data.js';
import { KnowledgeMapSvg } from '../components/svg/KnowledgeMapSvg.jsx';
import { ItemCard } from '../components/ui/ItemCard.jsx';
import { EmptyState } from '../components/ui/EmptyState.jsx';

export function LearningPathPage({
  items,
  busy,
  onOpenCreate,
  onEdit,
  onDelete,
  onFavorite,
  onStatusChange,
  onStageChange
}) {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((x) => {
      if (selectedCategory !== 'Todos' && x.category !== selectedCategory) return false;
      if (!q) return true;
      return `${x.title} ${x.notes} ${x.category}`.toLowerCase().includes(q);
    });
  }, [items, selectedCategory, query]);

  const masteryPct = useMemo(() => {
    if (!filtered.length) return 0;
    return Math.round(
      filtered.reduce((acc, item) => acc + Number(item.progress || 0), 0) / filtered.length
    );
  }, [filtered]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24 }}
      style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}
    >
      <header className="page-header">
        <p className="eyebrow">MAPA DE CONOCIMIENTO Y PROGRESO</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 12 }}>
          <div>
            <h1 className="page-title">
              Ruta de aprendizaje<span className="accent-em">.</span>
            </h1>
            <p className="muted-text" style={{ marginTop: 6 }}>
              Explora tu grafo de habilidades real y mueve tus recursos y proyectos entre etapas.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onOpenCreate('resource')}
          >
            <Plus size={16} />
            <span>Agregar a la ruta</span>
          </button>
        </div>
      </header>

      <section className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div className="panel-head">
          <div>
            <h2 className="panel-title">Mapa interactivo de áreas</h2>
            <p className="muted-text">
              Haz clic en un nodo de categoría para filtrar el tablero inferior ({selectedCategory}).
            </p>
          </div>
          <span className="chip chip-accent">Avance promedio: {masteryPct}%</span>
        </div>

        <KnowledgeMapSvg
          items={items}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />
      </section>

      <div className="toolbar">
        <label className="search-box">
          <Search size={16} />
          <input
            type="search"
            aria-label="Filtrar ruta por título o tema"
            placeholder="Filtrar módulos, recursos o proyectos en tu ruta…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>

        {selectedCategory !== 'Todos' && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setSelectedCategory('Todos')}
          >
            Ver todas las categorías
          </button>
        )}
      </div>

      {!items.length ? (
        <EmptyState
          mode="empty"
          title="Tu ruta de aprendizaje está vacía"
          description="Agrega tu primer recurso o proyecto para generar tu mapa visual de conocimiento."
          actionLabel="Crear primer recurso"
          onAction={() => onOpenCreate('resource')}
        />
      ) : (
        <div className="kanban-grid">
          {statuses.map((laneStatus) => {
            const laneItems = filtered.filter((x) => x.status === laneStatus);
            return (
              <section key={laneStatus} className="kanban-lane">
                <div className="lane-head">
                  <h2 className="panel-title" style={{ fontSize: '1.05rem' }}>
                    {laneStatus}
                  </h2>
                  <span className="chip">{laneItems.length}</span>
                </div>

                {laneItems.length ? (
                  laneItems.map((item) => (
                    <ItemCard
                      key={item.id}
                      item={item}
                      busy={busy}
                      showCover={false}
                      onEdit={onEdit}
                      onDelete={onDelete}
                      onFavorite={onFavorite}
                      onStatusChange={onStatusChange}
                      onStageChange={onStageChange}
                    />
                  ))
                ) : (
                  <div className="state-box" style={{ padding: 20 }}>
                    <p className="muted-text">No hay elementos en «{laneStatus}».</p>
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}
    </motion.div>
  );
}
