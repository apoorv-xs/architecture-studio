"use client";

import { useCallback, useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel: string;
  afterLabel: string;
  alt: string;
}

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeLabel,
  afterLabel,
  alt
}: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [percent, setPercent] = useState<number>(50);
  const [dragging, setDragging] = useState<boolean>(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / Math.max(1, rect.width)) * 100;
    setPercent(Math.min(96, Math.max(4, raw)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPercent((prev) => Math.max(4, prev - 5));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPercent((prev) => Math.min(96, prev + 5));
    } else if (e.key === "Home") {
      e.preventDefault();
      setPercent(4);
    } else if (e.key === "End") {
      e.preventDefault();
      setPercent(96);
    }
  };

  return (
    <div
      ref={containerRef}
      className="ba-slider"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      <img
        src={afterSrc}
        alt={`${alt}, ${afterLabel}`}
        className="ba-img"
        loading="eager"
        decoding="sync"
        fetchPriority="high"
      />
      <div
        className="ba-before-wrap"
        style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
      >
        <img
          src={beforeSrc}
          alt={`${alt}, ${beforeLabel}`}
          className="ba-img"
          loading="eager"
          decoding="sync"
          fetchPriority="high"
        />
      </div>

      <span className="ba-label ba-label-left">{beforeLabel}</span>
      <span className="ba-label ba-label-right">{afterLabel}</span>

      <div className="ba-divider" style={{ left: `${percent}%` }} aria-hidden="true" />
      <button
        type="button"
        role="slider"
        aria-label="Compare before and after spatial transformation"
        aria-valuemin={4}
        aria-valuemax={96}
        aria-valuenow={Math.round(percent)}
        className="ba-handle"
        style={{ left: `${percent}%` }}
        onKeyDown={handleKeyDown}
      >
        <MoveHorizontal size={18} aria-hidden="true" />
      </button>
    </div>
  );
}
