import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Plus, Star } from 'lucide-react';
import { categories, projectStages, statuses } from '../lib/data.js';
import { ItemCard } from '../components/ui/ItemCard.jsx';
import { EmptyState } from '../components/ui/EmptyState.jsx';

export function CollectionPage({
  items,
  mode,
  busy,
  onOpenCreate,
  onEdit,
  onDelete,
  onFavorite,
  onStatusChange,
  onStageChange
}) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Todos');
  const [status, setStatus] = useState('Todos');
  const [stage, setStage] = useState('Todos');
  const [favKind, setFavKind] = useState('Todos');

  const base = useMemo(() => {
    if (mode === 'favorites') return items.filter((x) => x.favorite);
    if (mode === 'projects') return items.filter((x) => x.kind === 'project');
    return items.filter((x) => x.kind === 'resource');
  }, [items, mode]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return base.filter((x) => {
      if (mode === 'favorites' && favKind !== 'Todos' && x.kind !== favKind) return false;
      if (category !== 'Todos' && x.category !== category) return false;
      if (status !== 'Todos' && x.status !== status) return false;
      if (mode === 'projects' && stage !== 'Todos' && x.project_stage !== stage) return false;
      if (!q) return true;
      return `${x.title} ${x.notes} ${x.category} ${(x.technologies || []).join(' ')}`
        .toLowerCase()
        .includes(q);
    });
  }, [base, mode, favKind, category, status, stage, query]);

  const hasFilters =
    Boolean(query.trim()) ||
    category !== 'Todos' ||
    status !== 'Todos' ||
    stage !== 'Todos' ||
    favKind !== 'Todos';

  const clearFilters = () => {
    setQuery('');
    setCategory('Todos');
    setStatus('Todos');
    setStage('Todos');
    setFavKind('Todos');
  };

  const copy =
    mode === 'favorites'
      ? {
          eyebrow: 'COLECCIÓN CURADA',
          title: 'Tus favoritos',
          desc: 'Acceso rápido a tus guías esenciales, cursos clave y proyectos destacados.'
        }
      : mode === 'projects'
        ? {
            eyebrow: 'PORTAFOLIO Y CONSTRUCCIÓN',
            title: 'Mis proyectos',
            desc: 'Gestiona tus prototipos, etapas de desarrollo, tecnologías y avances reales.'
          }
        : {
            eyebrow: 'ARSENAL DE CONOCIMIENTO',
            title: 'Biblioteca de recursos',
            desc: 'Organiza documentación, cursos, artículos y herramientas por dominio y progreso.'
          };

  const pinnedFavorites = mode === 'favorites' ? filtered.slice(0, 2) : [];
  const restFavorites = mode === 'favorites' ? filtered.slice(2) : filtered;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24 }}
      style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}
    >
      <header className="page-header">
        <p className="eyebrow">{copy.eyebrow}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 12 }}>
          <div>
            <h1 className="page-title">
              {copy.title}
              <span className="accent-em">.</span>
            </h1>
            <p className="muted-text" style={{ marginTop: 6 }}>
              {copy.desc}
            </p>
          </div>
          {mode !== 'favorites' && (
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onOpenCreate(mode === 'projects' ? 'project' : 'resource')}
            >
              <Plus size={16} />
              <span>Nuevo {mode === 'projects' ? 'proyecto' : 'recurso'}</span>
            </button>
          )}
        </div>
      </header>

      <div className="toolbar">
        <label className="search-box">
          <Search size={16} />
          <input
            type="search"
            aria-label="Buscar por título, nota o tecnología"
            placeholder="Buscar por título, tema o tecnología…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>

        <select
          aria-label="Filtrar por estado"
          className="filter-select"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="Todos">Estado: Todos</option>
          {statuses.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        {mode === 'projects' && (
          <select
            aria-label="Filtrar por etapa"
            className="filter-select"
            value={stage}
            onChange={(e) => setStage(e.target.value)}
          >
            <option value="Todos">Etapa: Todas</option>
            {projectStages.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        )}

        {mode === 'favorites' && (
          <select
            aria-label="Filtrar por tipo de favorito"
            className="filter-select"
            value={favKind}
            onChange={(e) => setFavKind(e.target.value)}
          >
            <option value="Todos">Tipo: Todos</option>
            <option value="resource">Solo recursos</option>
            <option value="project">Solo proyectos</option>
          </select>
        )}
      </div>

      <div className="chip-filters" role="group" aria-label="Filtrar por categoría">
        {['Todos', ...categories].map((cat) => (
          <button
            key={cat}
            type="button"
            className={`chip-filter-btn ${category === cat ? 'active' : ''}`}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="font-mono-label muted-text">
        Mostrando {filtered.length} de {base.length} elementos
      </div>

      {!base.length ? (
        <EmptyState
          mode="empty"
          title={
            mode === 'favorites'
              ? 'Aún no tienes favoritos guardados'
              : mode === 'projects'
                ? 'Tu portafolio de proyectos está listo'
                : 'Tu biblioteca está lista para empezar'
          }
          description={
            mode === 'favorites'
              ? 'Marca con una estrella tus recursos o proyectos imprescindibles para acceder a ellos al instante.'
              : 'Registra tu primer elemento para organizarlo por categoría, progreso y notas técnicas.'
          }
          actionLabel={mode === 'favorites' ? undefined : `Crear ${mode === 'projects' ? 'proyecto' : 'recurso'}`}
          onAction={
            mode === 'favorites'
              ? undefined
              : () => onOpenCreate(mode === 'projects' ? 'project' : 'resource')
          }
        />
      ) : !filtered.length ? (
        <EmptyState
          mode="search"
          title={`Sin coincidencias${query.trim() ? ` para «${query.trim()}»` : ''}`}
          description="Prueba ajustando el término de búsqueda o limpiando los filtros aplicados."
          actionLabel="Limpiar filtros"
          onAction={clearFilters}
        />
      ) : mode === 'favorites' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
          <section style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Star size={16} style={{ color: 'var(--accent-primary)' }} fill="currentColor" />
              <h2 className="panel-title">Acceso rápido / Fijados</h2>
            </div>
            <div className="cards-grid" style={{ gridTemplateColumns: pinnedFavorites.length === 1 ? 'minmax(0, 520px)' : undefined }}>
              <AnimatePresence>
                {pinnedFavorites.map((item) => (
                  <ItemCard
                    key={item.id}
                    item={item}
                    busy={busy}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    onFavorite={onFavorite}
                    onStatusChange={onStatusChange}
                    onStageChange={onStageChange}
                  />
                ))}
              </AnimatePresence>
            </div>
          </section>

          {restFavorites.length > 0 && (
            <section style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <h2 className="panel-title">Galería de favoritos</h2>
              <div className="cards-grid">
                <AnimatePresence>
                  {restFavorites.map((item) => (
                    <ItemCard
                      key={item.id}
                      item={item}
                      busy={busy}
                      onEdit={onEdit}
                      onDelete={onDelete}
                      onFavorite={onFavorite}
                      onStatusChange={onStatusChange}
                      onStageChange={onStageChange}
                    />
                  ))}
                </AnimatePresence>
              </div>
            </section>
          )}
        </div>
      ) : (
        <div className="cards-grid">
          <AnimatePresence>
            {filtered.map((item) => (
              <ItemCard
                key={item.id}
                item={item}
                busy={busy}
                onEdit={onEdit}
                onDelete={onDelete}
                onFavorite={onFavorite}
                onStatusChange={onStatusChange}
                onStageChange={onStageChange}
              />
            ))}
          </AnimatePresence>
        </div>
      )}

      {hasFilters && filtered.length > 0 && (
        <div>
          <button type="button" className="btn btn-ghost btn-sm" onClick={clearFilters}>
            Limpiar filtros activos
          </button>
        </div>
      )}
    </motion.div>
  );
}
