import React, { useMemo } from 'react';

export function KnowledgeMapSvg({ items, selectedCategory, onSelectCategory }) {
  const nodes = useMemo(() => {
    const groups = new Map();
    for (const item of items) {
      const cat = item.category || 'General';
      if (!groups.has(cat)) {
        groups.set(cat, { category: cat, count: 0, progressSum: 0, completed: 0 });
      }
      const entry = groups.get(cat);
      entry.count += 1;
      entry.progressSum += Number(item.progress || 0);
      if (item.status === 'Completado') entry.completed += 1;
    }

    const list = Array.from(groups.values());
    const cx = 420;
    const cy = 190;
    const rx = 270;
    const ry = 122;

    return list.map((g, idx) => {
      const angle = (idx / Math.max(list.length, 1)) * Math.PI * 2 - Math.PI / 2;
      const x = Math.round(cx + Math.cos(angle) * rx);
      const y = Math.round(cy + Math.sin(angle) * ry);
      const avg = g.count ? Math.round(g.progressSum / g.count) : 0;
      return { ...g, x, y, avg };
    });
  }, [items]);

  const totalAvg = useMemo(() => {
    if (!items.length) return 0;
    return Math.round(items.reduce((acc, i) => acc + Number(i.progress || 0), 0) / items.length);
  }, [items]);

  return (
    <div className="svg-map-wrap">
      <svg
        className="svg-map-canvas"
        viewBox="0 0 840 380"
        role="img"
        aria-label="Mapa interactivo de conocimiento por categoría"
      >
        <defs>
          <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--accent-primary)" stopOpacity="0.32" />
            <stop offset="100%" stopColor="var(--accent-primary)" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="420" cy="190" r="145" fill="url(#coreGlow)" />
        <ellipse
          cx="420"
          cy="190"
          rx="270"
          ry="122"
          fill="none"
          stroke="var(--border-subtle)"
          strokeDasharray="5 6"
        />

        {nodes.map((node) => {
          const isSelected = selectedCategory === node.category;
          const isDone = node.avg === 100;
          const strokeColor = isSelected
            ? 'var(--accent-primary)'
            : isDone
              ? 'var(--accent-success)'
              : 'var(--border-strong)';

          return (
            <g key={`edge-${node.category}`}>
              <line
                x1="420"
                y1="190"
                x2={node.x}
                y2={node.y}
                stroke={strokeColor}
                strokeWidth={isSelected ? 2.5 : 1.5}
                strokeOpacity={isSelected ? 0.95 : 0.55}
              />
            </g>
          );
        })}

        {/* Central Hub */}
        <g
          className="svg-node"
          tabIndex={0}
          role="button"
          aria-label={`Mostrar todas las categorías (${totalAvg}% promedio)`}
          onClick={() => onSelectCategory('Todos')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelectCategory('Todos');
            }
          }}
        >
          <circle
            cx="420"
            cy="190"
            r="52"
            fill="var(--bg-surface)"
            stroke={selectedCategory === 'Todos' ? 'var(--accent-primary)' : 'var(--border-strong)'}
            strokeWidth={selectedCategory === 'Todos' ? 3 : 2}
          />
          <text
            x="420"
            y="184"
            textAnchor="middle"
            fill="var(--ink-primary)"
            fontSize="13"
            fontWeight="700"
            fontFamily="var(--font-display)"
          >
            DevHub
          </text>
          <text
            x="420"
            y="204"
            textAnchor="middle"
            fill="var(--accent-text)"
            fontSize="12"
            fontFamily="var(--font-mono)"
          >
            {totalAvg}% global
          </text>
        </g>

        {/* Category Nodes */}
        {nodes.map((node) => {
          const isSelected = selectedCategory === node.category;
          const isDone = node.avg === 100;
          const ringColor = isDone
            ? 'var(--accent-success)'
            : node.avg > 0
              ? 'var(--accent-primary)'
              : 'var(--border-strong)';

          return (
            <g
              key={node.category}
              className="svg-node"
              tabIndex={0}
              role="button"
              aria-pressed={isSelected}
              aria-label={`Filtrar por ${node.category}: ${node.count} elementos, ${node.avg}% de avance`}
              onClick={() => onSelectCategory(isSelected ? 'Todos' : node.category)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectCategory(isSelected ? 'Todos' : node.category);
                }
              }}
            >
              <rect
                x={node.x - 66}
                y={node.y - 28}
                width="132"
                height="56"
                rx="14"
                fill="var(--bg-surface)"
                stroke={isSelected ? 'var(--accent-primary)' : ringColor}
                strokeWidth={isSelected ? 2.5 : 1.5}
              />
              <text
                x={node.x}
                y={node.y - 4}
                textAnchor="middle"
                fill="var(--ink-primary)"
                fontSize="13"
                fontWeight="600"
                fontFamily="var(--font-display)"
              >
                {node.category}
              </text>
              <text
                x={node.x}
                y={node.y + 15}
                textAnchor="middle"
                fill="var(--ink-muted)"
                fontSize="11"
                fontFamily="var(--font-mono)"
              >
                {node.count} ítems · {node.avg}%
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
