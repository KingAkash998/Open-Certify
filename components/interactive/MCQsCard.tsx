// components/interactive/MCQCard.tsx
'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';

export interface MCQData {
  id: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
  hint?: string;
}

interface MCQCardProps {
  data: MCQData;
  questionNumber?: number; // Optional question number prop
}

export function MCQCard({ data, questionNumber }: MCQCardProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState<boolean>(false);

  const isCorrect = selectedIndex === data.correctAnswerIndex;

  const handleSelect = (index: number) => {
    if (!submitted) setSelectedIndex(index);
  };

  const handleSubmit = () => {
    if (selectedIndex !== null) setSubmitted(true);
  };

  return (
    <div className="p-5 rounded-lg border border-border bg-surface space-y-4">
      {/* Dynamic Header */}
      <div className="flex items-center justify-between border-b border-border pb-2">
        <span className="text-xs font-mono uppercase text-primary font-semibold tracking-wider">
          {questionNumber ? `Question ${questionNumber} • Practice MCQ` : 'Practice MCQ'}
        </span>
      </div>

      <p className="text-sm font-medium text-foreground">{data.question}</p>

      {/* Options List */}
      <div className="space-y-2">
        {data.options.map((option, idx) => {
          let optionStyles = 'border-border bg-surface hover:border-primary/50';

          if (selectedIndex === idx) {
            optionStyles = 'border-primary bg-primary/10 text-foreground';
          }

          if (submitted) {
            if (idx === data.correctAnswerIndex) {
              optionStyles = 'border-emerald-500 bg-emerald-500/10 text-emerald-400';
            } else if (selectedIndex === idx && !isCorrect) {
              optionStyles = 'border-red-500 bg-red-500/10 text-red-400';
            }
          }

          return (
            <button
              key={idx}
              onClick={() => handleSelect(idx)}
              className={`w-full p-3 text-left text-xs rounded border transition-all flex justify-between items-center ${optionStyles}`}
            >
              <span>{option}</span>
              <span className="text-[10px] text-muted-foreground uppercase font-mono">
                Option {idx + 1}
              </span>
            </button>
          );
        })}
      </div>

      {/* Actions & Feedback */}
      {!submitted ? (
        <Button
          size="sm"
          disabled={selectedIndex === null}
          onClick={handleSubmit}
        >
          Check Answer
        </Button>
      ) : (
        <div className={`p-3 rounded text-xs space-y-1 ${isCorrect ? 'bg-emerald-500/10 text-emerald-300' : 'bg-red-500/10 text-red-300'}`}>
          <p className="font-semibold">{isCorrect ? '✓ Correct!' : '✕ Incorrect'}</p>
          <p className="text-muted-foreground">{data.explanation}</p>
        </div>
      )}
    </div>
  );
}