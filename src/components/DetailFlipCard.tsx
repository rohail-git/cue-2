import { useState, useEffect } from 'react';
import { DetailModeToggle } from './DetailModeToggle';
import type { DetailCardMode } from '../types';

interface DetailFlipCardProps {
  mode: DetailCardMode;
  onChange: (next: DetailCardMode) => void;
  simple: React.ReactNode;
  advanced: React.ReactNode;
  showToggle?: boolean;
}

export function DetailFlipCard({
  mode,
  onChange,
  simple,
  advanced,
  showToggle = true,
}: DetailFlipCardProps) {
  const [isFlipping, setIsFlipping] = useState(false);
  const [displayMode, setDisplayMode] = useState<DetailCardMode>(mode);

  useEffect(() => {
    if (mode !== displayMode) {
      setIsFlipping(true);
      setDisplayMode(mode);
      setTimeout(() => setIsFlipping(false), 300);
    }
  }, [mode, displayMode]);

  return (
    <div className="detail-flip-card">
      {showToggle && (
        <div className="flex items-center justify-end mb-4">
          <DetailModeToggle mode={mode} onChange={onChange} />
        </div>
      )}

      <div
        className={`flip-card-inner ${isFlipping ? 'flipping' : ''} ${
          displayMode === 'advanced' ? 'flipped' : ''
        }`}
        style={{ transform: displayMode === 'advanced' ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
      >
        <div className="flip-card-face flip-card-front" data-detail-mode="simple">
          {simple}
        </div>
        <div className="flip-card-face flip-card-back" data-detail-mode="advanced">
          {advanced}
        </div>
      </div>
    </div>
  );
}