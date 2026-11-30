import React, { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw, Square, Volume2, VolumeX } from 'lucide-react';
import { mrJoNarrator, NarratorStatus } from '../utils/narrator';

interface MrJoNarratorBarProps {
  primaryText: string;
  primaryButtonLabel: string;
  secondaryText?: string;
  secondaryButtonLabel?: string;
  contextTitle?: string;
}

export const MrJoNarratorBar: React.FC<MrJoNarratorBarProps> = ({
  primaryText,
  primaryButtonLabel,
  secondaryText,
  secondaryButtonLabel,
  contextTitle = 'Mr Jo – Pembimbing Matematika',
}) => {
  const [status, setStatus] = useState<NarratorStatus>(mrJoNarrator.status);
  const [activeLabel, setActiveLabel] = useState<string>(mrJoNarrator.activeLabel);

  useEffect(() => {
    return mrJoNarrator.subscribe((nextStatus, nextLabel) => {
      setStatus(nextStatus);
      setActiveLabel(nextLabel);
    });
  }, []);

  if (!mrJoNarrator.isSupported) {
    return (
      <div className="flex items-center gap-2.5 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800">
        <VolumeX className="h-4 w-4 shrink-0" />
        <span>
          Narator Suara Mr Jo tidak didukung oleh peramban ini karena fitur Web Speech API tidak tersedia.
        </span>
      </div>
    );
  }

  const isSpeaking = status === 'speaking';
  const isPaused = status === 'paused';
  const isActive = isSpeaking || isPaused;

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-teal-200/80 bg-teal-50/60 px-3 py-2">
      <div className="flex items-center gap-2 min-w-0">
        <Volume2 className="h-4 w-4 shrink-0 text-teal-700" />
        <div className="text-xs text-slate-700 truncate">
          <span className="font-semibold text-teal-900">{contextTitle}</span>
          {isActive && activeLabel && (
            <span className="text-slate-600"> · {activeLabel}</span>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => mrJoNarrator.speak(primaryText, primaryButtonLabel)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-teal-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-teal-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Play className="h-3.5 w-3.5" />
          <span>{primaryButtonLabel}</span>
        </button>

        {secondaryText && secondaryButtonLabel && (
          <button
            type="button"
            onClick={() => mrJoNarrator.speak(secondaryText, secondaryButtonLabel)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-teal-300 bg-white px-3 py-1.5 text-xs font-medium text-teal-800 hover:bg-teal-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Volume2 className="h-3.5 w-3.5" />
            <span>{secondaryButtonLabel}</span>
          </button>
        )}

        {isSpeaking && (
          <button
            type="button"
            onClick={() => mrJoNarrator.pause()}
            aria-label="Jeda suara Mr Jo"
            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Pause className="h-3.5 w-3.5" />
            <span>Jeda</span>
          </button>
        )}

        {isPaused && (
          <button
            type="button"
            onClick={() => mrJoNarrator.resume()}
            aria-label="Lanjutkan suara Mr Jo"
            className="inline-flex items-center gap-1 rounded-lg border border-teal-300 bg-white px-2.5 py-1.5 text-xs font-medium text-teal-800 hover:bg-teal-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Play className="h-3.5 w-3.5" />
            <span>Lanjutkan</span>
          </button>
        )}

        {isActive && (
          <button
            type="button"
            onClick={() => mrJoNarrator.stop()}
            aria-label="Hentikan suara Mr Jo"
            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Square className="h-3.5 w-3.5" />
            <span>Hentikan</span>
          </button>
        )}

        {activeLabel && (
          <button
            type="button"
            onClick={() => mrJoNarrator.replay()}
            aria-label="Ulangi bacaan Mr Jo"
            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Ulangi</span>
          </button>
        )}
      </div>
    </div>
  );
};
