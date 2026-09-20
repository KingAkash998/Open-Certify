'use client';

import React, { useState } from 'react';

interface LayerConfig {
  name: string;
  nodes: number;
}

export const NeuralGraph: React.FC<{ layers?: LayerConfig[] }> = ({
  layers = [
    { name: 'Input', nodes: 3 },
    { name: 'Hidden 1', nodes: 4 },
    { name: 'Output', nodes: 2 },
  ],
}) => {
  const [activeNode, setActiveNode] = useState<{ layer: number; node: number } | null>(null);

  const width = 480;
  const height = 200;
  const layerSpacing = width / (layers.length + 1);

  // Generate node coordinates dynamically
  const layout = layers.map((layer, lIdx) => {
    const x = layerSpacing * (lIdx + 1);
    const nodeSpacing = height / (layer.nodes + 1);
    const nodeCoords = Array.from({ length: layer.nodes }).map((_, nIdx) => ({
      x,
      y: nodeSpacing * (nIdx + 1),
    }));
    return { ...layer, coords: nodeCoords };
  });

  return (
    <div className="p-4 rounded-lg border border-border bg-surface my-6">
      <div className="flex items-center justify-between mb-2">
        <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Architecture Inspector
        </h4>
        <span className="text-xs text-primary font-mono">
          {activeNode
            ? `Layer: ${layers[activeNode.layer].name} (Node ${activeNode.node + 1})`
            : 'Hover a node to inspect'}
        </span>
      </div>

      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
        {/* Render Connection Lines */}
        {layout.map((layer, lIdx) => {
          if (lIdx === layout.length - 1) return null;
          const nextLayer = layout[lIdx + 1];

          return layer.coords.map((source, sIdx) =>
            nextLayer.coords.map((target, tIdx) => {
              const isHighlighted =
                activeNode &&
                ((activeNode.layer === lIdx && activeNode.node === sIdx) ||
                  (activeNode.layer === lIdx + 1 && activeNode.node === tIdx));

              return (
                <line
                  key={`${lIdx}-${sIdx}-${tIdx}`}
                  x1={source.x}
                  y1={source.y}
                  x2={target.x}
                  y2={target.y}
                  stroke={isHighlighted ? 'hsl(var(--primary))' : 'hsl(var(--border))'}
                  strokeWidth={isHighlighted ? 2 : 1}
                  strokeOpacity={isHighlighted ? 0.9 : 0.4}
                  className="transition-all duration-200"
                />
              );
            })
          );
        })}

        {/* Render Layer Nodes */}
        {layout.map((layer, lIdx) =>
          layer.coords.map((node, nIdx) => {
            const isActive = activeNode?.layer === lIdx && activeNode?.node === nIdx;

            return (
              <g
                key={`node-${lIdx}-${nIdx}`}
                className="cursor-pointer"
                onMouseEnter={() => setActiveNode({ layer: lIdx, node: nIdx })}
                onMouseLeave={() => setActiveNode(null)}
              >
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={12}
                  fill={isActive ? 'hsl(var(--primary))' : 'hsl(var(--surface-muted))'}
                  stroke={isActive ? 'hsl(var(--primary-foreground))' : 'hsl(var(--primary))'}
                  strokeWidth={2}
                  className="transition-colors duration-150"
                />
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={4}
                  fill={isActive ? 'hsl(var(--primary-foreground))' : 'hsl(var(--primary))'}
                />
              </g>
            );
          })
        )}
      </svg>
    </div>
  );
};