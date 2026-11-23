'use client';

import React, { useState } from 'react';

interface MatrixProps {
  label: string;
  data: number[][];
  editable?: boolean;
  onChange?: (newData: number[][]) => void;
}

export const MatrixRenderer: React.FC<MatrixProps> = ({
  label,
  data: initialData,
  editable = false,
  onChange,
}) => {
  const [matrix, setMatrix] = useState<number[][]>(initialData);

  const handleCellChange = (rowIdx: number, colIdx: number, val: string) => {
    const num = parseFloat(val) || 0;
    const updated = matrix.map((row, r) =>
      row.map((cell, c) => (r === rowIdx && c === colIdx ? num : cell))
    );
    setMatrix(updated);
    if (onChange) onChange(updated);
  };

  const rows = matrix.length;
  const cols = matrix[0]?.length || 0;

  return (
    <div className="inline-flex flex-col items-center p-4 rounded-lg border border-border bg-surface shadow-sm my-4">
      <div className="flex items-center justify-between w-full mb-3">
        <span className="text-xs font-mono font-semibold text-primary">{label}</span>
        <span className="text-[10px] font-mono text-muted-foreground">
          {rows}×{cols}
        </span>
      </div>

      {/* Bracket Matrix Wrapper */}
      <div className="relative px-3 py-1 flex items-center">
        {/* Left Bracket */}
        <div className="absolute left-0 top-0 bottom-0 w-2 border-l-2 border-t-2 border-b-2 border-foreground/40 rounded-l-sm" />

        {/* Matrix Grid */}
        <div
          className="grid gap-2"
          style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
        >
          {matrix.map((row, rIdx) =>
            row.map((val, cIdx) => (
              <div key={`${rIdx}-${cIdx}`} className="flex items-center justify-center">
                {editable ? (
                  <input
                    type="number"
                    value={val}
                    onChange={(e) => handleCellChange(rIdx, cIdx, e.target.value)}
                    className="w-12 h-9 text-center font-mono text-xs rounded bg-surface-muted border border-border text-foreground focus:outline-none focus:border-primary"
                  />
                ) : (
                  <span className="w-10 h-8 flex items-center justify-center font-mono text-xs text-foreground bg-surface-muted/50 rounded">
                    {val}
                  </span>
                )}
              </div>
            ))
          )}
        </div>

        {/* Right Bracket */}
        <div className="absolute right-0 top-0 bottom-0 w-2 border-r-2 border-t-2 border-b-2 border-foreground/40 rounded-r-sm" />
      </div>
    </div>
  );
};