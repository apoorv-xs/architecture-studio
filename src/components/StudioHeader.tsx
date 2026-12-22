"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { siteConfig } from "@/config/site.config";

interface StudioHeaderProps {
  theme: "day" | "night";
  onToggleTheme: () => void;
}

export function StudioHeader({ theme, onToggleTheme }: StudioHeaderProps) {
  const [clockText, setClockText] = useState<string>("");

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: siteConfig.timeZone,
          hour: "2-digit",
          minute: "2-digit",
          hour12: false
        }).format(new Date());
        setClockText(`${siteConfig.cityCode} ${formatted} ${siteConfig.timeZoneLabel}`);
      } catch {
        setClockText(`${siteConfig.cityCode} ${siteConfig.timeZoneLabel}`);
      }
    };

    updateClock();
    const id = window.setInterval(updateClock, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <a href="#top" className="brand-mark" aria-label={siteConfig.studioName}>
          <span className="brand-mono" aria-hidden="true">
            {siteConfig.monogram}
          </span>
          <span>{siteConfig.studioName}</span>
        </a>

        <div className="header-meta">
          <nav className="header-nav" aria-label="Primary navigation">
            <a href="#works">Works</a>
            <a href="#process">Process</a>
            <a href="#inquire">Inquire</a>
          </nav>

          <span className="mono clock-pill" aria-live="off">
            {clockText || `${siteConfig.cityCode} ${siteConfig.timeZoneLabel}`}
          </span>

          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={
              theme === "day"
                ? `Switch to ${siteConfig.nightThemeLabel}`
                : `Switch to ${siteConfig.dayThemeLabel}`
            }
          >
            {theme === "day" ? <Moon size={13} aria-hidden="true" /> : <Sun size={13} aria-hidden="true" />}
            <span>{theme === "day" ? "Night" : "Day"}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
