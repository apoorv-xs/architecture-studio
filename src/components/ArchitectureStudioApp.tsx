"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { ArrowUpRight, LayoutGrid, List, Minus, Plus } from "lucide-react";
import {
  assetPath,
  siteConfig,
  type CurrencyCode,
  type ProjectItem,
  type Typology
} from "@/config/site.config";
import { CaseStudyDrawer } from "./CaseStudyDrawer";
import { HeroShaderCanvas } from "./HeroShaderCanvas";
import { ProjectQualifier } from "./ProjectQualifier";
import { StudioHeader } from "./StudioHeader";

type FilterValue = "All" | Typology;
type ViewMode = "grid" | "list";

export function ArchitectureStudioApp() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const filters: FilterValue[] = useMemo(
    () => ["All", ...siteConfig.briefOptions.typologies],
    []
  );

  const [theme, setTheme] = useState<"day" | "night">("day");
  const [filter, setFilter] = useState<FilterValue>("All");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [currency, setCurrency] = useState<CurrencyCode>(siteConfig.defaultCurrency);
  const [openStep, setOpenStep] = useState<string>(siteConfig.process[0]?.step ?? "01");
  const [presetNote, setPresetNote] = useState<string>("");
  const [presetTypology, setPresetTypology] = useState<Typology | null>(null);
  const [presetProjectTitle, setPresetProjectTitle] = useState<string>("");
  const [hoveredProject, setHoveredProject] = useState<ProjectItem | null>(null);

  const previewRef = useRef<HTMLDivElement | null>(null);
  const heroImgRef = useRef<HTMLImageElement | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const mouseTarget = useRef({ x: -999, y: -999 });
  const mouseCurrent = useRef({ x: -999, y: -999 });

  const activeSlug = searchParams.get("project");
  const activeProject = useMemo(
    () => siteConfig.projects.find((p) => p.slug === activeSlug) ?? null,
    [activeSlug]
  );

  const filteredProjects = useMemo(() => {
    if (filter === "All") return siteConfig.projects;
    return siteConfig.projects.filter((p) => p.typology === filter);
  }, [filter]);

  useEffect(() => {
    const initial = document.documentElement.getAttribute("data-theme");
    if (initial === "night" || initial === "day") {
      setTheme(initial);
    }
  }, []);

  const toggleTheme = () => {
    const next = theme === "day" ? "night" : "day";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem(siteConfig.themeStorageKey, next);
    } catch {
      // ignore storage errors
    }
  };

  // Single-RAF Lenis + GSAP ScrollTrigger pipeline
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true
    });

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      if (heroImgRef.current) {
        gsap.to(heroImgRef.current, {
          yPercent: 9,
          scale: 1.07,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero-media-frame",
            start: "top top",
            end: "bottom top",
            scrub: true
          }
        });
      }

      gsap.from(".reveal-card", {
        y: 22,
        opacity: 0,
        duration: 0.72,
        ease: "power3.out",
        stagger: 0.08,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: "#works",
          start: "top 82%",
          once: true
        }
      });
    }, rootRef);

    return () => {
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  // Damped cursor-tracked image preview for List view (only while hovering)
  useEffect(() => {
    if (viewMode !== "list" || !hoveredProject) return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer) return;

    let rafId = 0;
    const onMove = (e: MouseEvent) => {
      mouseTarget.current.x = e.clientX;
      mouseTarget.current.y = e.clientY;
      if (prefersReduced && previewRef.current) {
        previewRef.current.style.transform = `translate3d(${e.clientX + 24}px, ${e.clientY - 90}px, 0)`;
      }
    };
    window.addEventListener("mousemove", onMove, { passive: true });

    if (!prefersReduced) {
      const animate = () => {
        mouseCurrent.current.x += (mouseTarget.current.x - mouseCurrent.current.x) * 0.14;
        mouseCurrent.current.y += (mouseTarget.current.y - mouseCurrent.current.y) * 0.14;
        if (previewRef.current) {
          previewRef.current.style.transform = `translate3d(${mouseCurrent.current.x + 24}px, ${
            mouseCurrent.current.y - 90
          }px, 0)`;
        }
        rafId = window.requestAnimationFrame(animate);
      };
      rafId = window.requestAnimationFrame(animate);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
    };
  }, [viewMode, hoveredProject]);

  const openProject = (slug: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("project", slug);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const closeProject = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("project");
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const handleInquireFromProject = (title: string, typology: Typology) => {
    setPresetProjectTitle(title);
    setPresetTypology(typology);
    setPresetNote(`Interested in a project similar to ${title}.`);
    closeProject();
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.requestAnimationFrame(() => {
      document
        .getElementById("inquire")
        ?.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
    });
  };

  const heroSrc = assetPath(siteConfig.heroImage);

  return (
    <div ref={rootRef} id="top">
      <StudioHeader theme={theme} onToggleTheme={toggleTheme} />

      <main>
        {/* Hero */}
        <section className="shell hero-section">
          <div className="hero-grid">
            <h1 className="hero-title">{siteConfig.heroHeadline}</h1>
            <div className="hero-aside">
              <p className="hero-subline">{siteConfig.heroSubline}</p>
              <div className="hero-cta-row">
                <a href="#works" className="btn-primary">
                  <span>View selected works</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                <a href="#inquire" className="btn-ghost">
                  Start a brief
                </a>
              </div>
            </div>
          </div>

          <div className="hero-media-frame">
            <img
              ref={heroImgRef}
              src={heroSrc}
              alt={siteConfig.heroImageAlt}
              width={siteConfig.heroImageWidth}
              height={siteConfig.heroImageHeight}
              className="hero-media-img"
              loading="eager"
              decoding="sync"
              fetchPriority="high"
            />
            <HeroShaderCanvas imageSrc={heroSrc} />
          </div>

          <div className="spec-strip" aria-label="Studio quick specifications">
            <div className="spec-cell">
              <span className="mono spec-label">Established</span>
              <span className="spec-value">{siteConfig.established}</span>
            </div>
            <div className="spec-cell">
              <span className="mono spec-label">Active commissions</span>
              <span className="spec-value">{siteConfig.activeCommissions}</span>
            </div>
            <div className="spec-cell">
              <span className="mono spec-label">Practice base</span>
              <span className="spec-value">{siteConfig.practiceBase}</span>
            </div>
            <div className="spec-cell">
              <span className="mono spec-label">Coordinates</span>
              <span className="spec-value mono">{siteConfig.coordinates}</span>
            </div>
          </div>
        </section>

        {/* Selected Works */}
        <section id="works" className="section-block">
          <div className="shell">
            <div className="section-head">
              <div>
                <span className="mono spec-label">
                  {siteConfig.copy.worksEyebrow} / {filteredProjects.length} projects
                </span>
                <h2 className="section-title" style={{ marginTop: 10 }}>
                  {siteConfig.copy.worksHeading}
                </h2>
              </div>
            </div>

            <div className="controls-bar">
              <div className="filter-group" role="group" aria-label="Filter projects by typology">
                {filters.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className="filter-btn"
                    aria-pressed={filter === item}
                    onClick={() => setFilter(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>

              <div className="view-group">
                <label htmlFor="currency-switcher" className="sr-only">
                  Display currency
                </label>
                <select
                  id="currency-switcher"
                  className="currency-select"
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                >
                  {siteConfig.currencies.map((code) => (
                    <option key={code} value={code}>
                      {code}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  className="filter-btn"
                  aria-pressed={viewMode === "grid"}
                  onClick={() => setViewMode("grid")}
                  aria-label="Grid view"
                >
                  <LayoutGrid size={14} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="filter-btn"
                  aria-pressed={viewMode === "list"}
                  onClick={() => setViewMode("list")}
                  aria-label="List view"
                >
                  <List size={14} aria-hidden="true" />
                </button>
              </div>
            </div>

            {viewMode === "grid" ? (
              <div className="works-grid">
                {filteredProjects.map((project, idx) => (
                  <button
                    key={project.slug}
                    type="button"
                    className="work-card reveal-card"
                    onClick={() => openProject(project.slug)}
                  >
                    <div className="work-card-media">
                      <img
                        src={assetPath(project.heroImage)}
                        alt={project.title}
                        width={project.heroWidth}
                        height={project.heroHeight}
                        loading={idx < 2 ? "eager" : "lazy"}
                        decoding={idx < 2 ? "sync" : "async"}
                      />
                    </div>
                    <div className="work-card-meta">
                      <h3 className="work-card-title">{project.title}</h3>
                      <span className="mono spec-label">
                        {project.index} / {project.year}
                      </span>
                    </div>
                    <div className="work-card-sub">
                      <span>
                        {project.typology}, {project.location}
                      </span>
                      <span className="mono">{project.budgetBand[currency]}</span>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="works-list" onMouseLeave={() => setHoveredProject(null)}>
                {filteredProjects.map((project) => (
                  <button
                    key={project.slug}
                    type="button"
                    className="work-row"
                    onClick={() => openProject(project.slug)}
                    onMouseEnter={() => setHoveredProject(project)}
                    onFocus={() => setHoveredProject(project)}
                  >
                    <span className="mono spec-label">{project.index}</span>
                    <span className="work-row-title">{project.title}</span>
                    <span className="work-row-hide-mobile" style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
                      {project.location}
                    </span>
                    <span className="mono work-row-hide-mobile">{project.typology}</span>
                    <span className="mono work-row-hide-mobile">{project.budgetBand[currency]}</span>
                    <span className="mono">{project.year}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Process Accordion */}
        <section id="process" className="section-block">
          <div className="shell">
            <div className="section-head">
              <div>
                <span className="mono spec-label">
                  Methodology / {siteConfig.process.length} phases
                </span>
                <h2 className="section-title" style={{ marginTop: 10 }}>
                  {siteConfig.copy.processHeading}
                </h2>
              </div>
            </div>

            <div className="process-list">
              {siteConfig.process.map((stage) => {
                const isOpen = openStep === stage.step;
                const triggerId = `process-trigger-${stage.step}`;
                const panelId = `process-panel-${stage.step}`;
                return (
                  <div key={stage.step} className="process-item">
                    <button
                      id={triggerId}
                      type="button"
                      className="process-trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenStep(isOpen ? "" : stage.step)}
                    >
                      <span className="mono spec-label">{stage.step}</span>
                      <span className="process-title">{stage.title}</span>
                      <span className="mono spec-label process-duration-desktop">{stage.duration}</span>
                      {isOpen ? <Minus size={18} aria-hidden="true" /> : <Plus size={18} aria-hidden="true" />}
                    </button>
                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        className="process-panel"
                      >
                        <p style={{ margin: 0, color: "var(--muted)", fontSize: "0.98rem" }}>
                          {stage.summary}
                        </p>
                        <div className="deliverables-row">
                          {stage.deliverables.map((item) => (
                            <span key={item} className="deliverable-tag">
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 2-Step Project Brief Qualifier */}
        <ProjectQualifier
          currency={currency}
          onChangeCurrency={setCurrency}
          presetNote={presetNote}
          presetTypology={presetTypology}
          presetProjectTitle={presetProjectTitle}
        />
      </main>

      <footer className="site-footer">
        <div className="shell footer-inner">
          <span className="mono">
            {siteConfig.studioName} / {siteConfig.practiceBase}
          </span>
          <div className="footer-links">
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            <a href={`https://wa.me/${siteConfig.whatsappNumber}`} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
          </div>
        </div>
      </footer>

      {/* Cursor-tracked preview for List view */}
      {viewMode === "list" && (
        <div
          ref={previewRef}
          className={`cursor-preview ${hoveredProject ? "visible" : ""}`}
          aria-hidden="true"
        >
          {hoveredProject && <img src={assetPath(hoveredProject.heroImage)} alt="" />}
        </div>
      )}

      {/* URL-synced Case Study Drawer */}
      <CaseStudyDrawer
        project={activeProject}
        currency={currency}
        onClose={closeProject}
        onInquire={handleInquireFromProject}
      />
    </div>
  );
}
