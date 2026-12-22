"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { assetPath, type CurrencyCode, type ProjectItem, type Typology } from "@/config/site.config";
import { BeforeAfterSlider } from "./BeforeAfterSlider";

interface CaseStudyDrawerProps {
  project: ProjectItem | null;
  currency: CurrencyCode;
  onClose: () => void;
  onInquire: (projectTitle: string, typology: Typology) => void;
}

export function CaseStudyDrawer({ project, currency, onClose, onInquire }: CaseStudyDrawerProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;
    openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab" && panelRef.current) {
        const focusables = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (!first || !last) return;
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      openerRef.current?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div ref={panelRef} className="drawer-panel">
        <div className="drawer-topbar">
          <span className="mono">
            Project {project.index} / {project.typology}
          </span>
          <button
            ref={closeBtnRef}
            type="button"
            className="btn-ghost"
            onClick={onClose}
            aria-label="Close case study"
            style={{ minHeight: 38, padding: "6px 14px" }}
          >
            <X size={15} aria-hidden="true" />
            <span>Close</span>
          </button>
        </div>

        <div className="drawer-body">
          <aside className="drawer-specs">
            <div className="spec-row">
              <span className="mono spec-label">Location</span>
              <span>{project.location}</span>
            </div>
            <div className="spec-row">
              <span className="mono spec-label">Area</span>
              <span>{project.areaSqft}</span>
            </div>
            <div className="spec-row">
              <span className="mono spec-label">Year &amp; Status</span>
              <span>
                {project.year}, {project.status}
              </span>
            </div>
            <div className="spec-row">
              <span className="mono spec-label">Indicative Scale ({currency})</span>
              <span>{project.budgetBand[currency]}</span>
            </div>
            <div className="spec-row">
              <span className="mono spec-label">Scope</span>
              <span>{project.scope.join(", ")}</span>
            </div>
            <div className="spec-row" style={{ borderBottom: 0 }}>
              <span className="mono spec-label">Material Schedule</span>
              <div className="swatch-grid">
                {project.materials.map((mat) => (
                  <div key={mat.name} className="swatch-item">
                    <span
                      className="swatch-chip"
                      style={{ backgroundColor: mat.hex }}
                      aria-hidden="true"
                    />
                    <span style={{ fontSize: "0.78rem", lineHeight: 1.25 }}>
                      <strong style={{ display: "block", fontWeight: 500 }}>{mat.name}</strong>
                      <span style={{ color: "var(--muted)", display: "block" }}>{mat.finish}</span>
                      <span style={{ color: "var(--muted)", fontSize: "0.7rem" }}>{mat.origin}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              className="btn-primary"
              onClick={() => onInquire(project.title, project.typology)}
            >
              <span>Discuss a similar brief</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </button>
          </aside>

          <div className="drawer-content">
            <div>
              <h2
                id="case-study-title"
                className="display"
                style={{ fontSize: "clamp(2.2rem, 4.4vw, 3.6rem)", margin: "0 0 12px" }}
              >
                {project.title}
              </h2>
              <p style={{ margin: 0, fontSize: "1.08rem", color: "var(--muted)", maxWidth: "60ch" }}>
                {project.summary}
              </p>
            </div>

            {project.beforeImage && project.beforeLabel && project.afterLabel ? (
              <div>
                <span className="mono spec-label" style={{ display: "block", marginBottom: 10 }}>
                  {project.beforeLabel} / {project.afterLabel}
                </span>
                <BeforeAfterSlider
                  beforeSrc={assetPath(project.beforeImage)}
                  afterSrc={assetPath(project.heroImage)}
                  beforeLabel={project.beforeLabel}
                  afterLabel={project.afterLabel}
                  alt={project.title}
                />
              </div>
            ) : (
              <figure style={{ margin: 0 }}>
                <div
                  style={{
                    width: "100%",
                    aspectRatio: "16 / 10",
                    overflow: "hidden",
                    border: "1px solid var(--hairline)",
                    background: "var(--surface)"
                  }}
                >
                  <img
                    src={assetPath(project.heroImage)}
                    alt={project.title}
                    width={project.heroWidth}
                    height={project.heroHeight}
                    decoding="async"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <figcaption className="mono spec-label" style={{ marginTop: 8 }}>
                  {project.location} / {project.status}
                </figcaption>
              </figure>
            )}

            <p style={{ margin: 0, fontSize: "0.98rem", maxWidth: "62ch", lineHeight: 1.75 }}>
              {project.narrative}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
