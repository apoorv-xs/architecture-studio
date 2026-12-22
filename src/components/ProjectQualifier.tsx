"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, MessageCircle } from "lucide-react";
import { siteConfig, type CurrencyCode, type Typology } from "@/config/site.config";

interface ProjectQualifierProps {
  currency: CurrencyCode;
  onChangeCurrency: (next: CurrencyCode) => void;
  presetNote: string;
  presetTypology: Typology | null;
  presetProjectTitle: string;
}

export function ProjectQualifier({
  currency,
  onChangeCurrency,
  presetNote,
  presetTypology,
  presetProjectTitle
}: ProjectQualifierProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [typology, setTypology] = useState<Typology>(
    siteConfig.briefOptions.typologies[0] ?? "Residential"
  );
  const scales = siteConfig.briefOptions.scales[currency];
  const [scale, setScale] = useState<string>(scales[1] ?? scales[0] ?? "");
  const [city, setCity] = useState<string>(siteConfig.briefOptions.cities[0] ?? "");
  const [name, setName] = useState<string>("");
  const [siteNote, setSiteNote] = useState<string>(presetNote);

  // Keep selected scale valid whenever currency switches
  useEffect(() => {
    const nextScales = siteConfig.briefOptions.scales[currency];
    if (!nextScales.includes(scale)) {
      setScale(nextScales[1] ?? nextScales[0] ?? "");
    }
  }, [currency, scale]);

  // Sync preset reference note and typology when coming from a Case Study Drawer
  useEffect(() => {
    if (presetNote) {
      setSiteNote(presetNote);
    }
  }, [presetNote]);

  useEffect(() => {
    if (presetTypology) {
      setTypology(presetTypology);
    }
  }, [presetTypology]);

  const buildWhatsAppUrl = () => {
    const note = (siteNote || "Sharing plot details shortly.").trim();
    const lines = [
      `Hello ${siteConfig.studioName},`,
      `Brief: ${typology} project in ${city}`,
      `Scale (${currency}): ${scale}`,
      name ? `Name: ${name.trim()}` : "",
      `Notes: ${note}`
    ].filter(Boolean);
    return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
  };

  return (
    <section id="inquire" className="section-block">
      <div className="shell qualifier-grid">
        <div>
          <span className="mono spec-label">Step {step} of 2 / Commission Brief</span>
          <h2 className="section-title" style={{ marginTop: 12 }}>
            {siteConfig.copy.briefHeading}
          </h2>
          <p style={{ marginTop: 16, color: "var(--muted)", maxWidth: "46ch", fontSize: "1rem" }}>
            {siteConfig.copy.briefSubline}
          </p>
          <div style={{ marginTop: 28, display: "flex", flexDirection: "column", gap: 6 }}>
            <span className="mono spec-label">
              {siteConfig.principalName} · {siteConfig.registrationLabel}
            </span>
            <a href={`mailto:${siteConfig.email}`} style={{ textDecoration: "underline" }}>
              {siteConfig.email}
            </a>
            <span style={{ color: "var(--muted)" }}>{siteConfig.phoneDisplay}</span>
          </div>
        </div>

        <div className="qualifier-card">
          {presetProjectTitle && (
            <div
              className="mono"
              style={{
                marginBottom: 18,
                padding: "8px 12px",
                border: "1px solid var(--hairline)",
                background: "var(--bg)"
              }}
            >
              Reference project: {presetProjectTitle}
            </div>
          )}

          {step === 1 ? (
            <div>
              <div className="field-block">
                <span className="mono spec-label">Typology</span>
                <div className="chip-row" role="group" aria-label="Project typology">
                  {siteConfig.briefOptions.typologies.map((item) => (
                    <button
                      key={item}
                      type="button"
                      className="filter-btn"
                      aria-pressed={typology === item}
                      onClick={() => setTypology(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div className="field-block">
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 12,
                    flexWrap: "wrap"
                  }}
                >
                  <span className="mono spec-label">Indicative Scale ({currency})</span>
                  <div className="filter-group" role="group" aria-label="Brief currency">
                    {siteConfig.currencies.map((code) => (
                      <button
                        key={code}
                        type="button"
                        className="filter-btn"
                        aria-pressed={currency === code}
                        onClick={() => onChangeCurrency(code)}
                        style={{ minHeight: 30, padding: "3px 9px", fontSize: "0.7rem" }}
                      >
                        {code}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="chip-row" role="group" aria-label="Project scale">
                  {scales.map((item) => (
                    <button
                      key={item}
                      type="button"
                      className="filter-btn"
                      aria-pressed={scale === item}
                      onClick={() => setScale(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div className="field-block">
                <span className="mono spec-label">City / Region</span>
                <div className="chip-row" role="group" aria-label="Project city">
                  {siteConfig.briefOptions.cities.map((item) => (
                    <button
                      key={item}
                      type="button"
                      className="filter-btn"
                      aria-pressed={city === item}
                      onClick={() => setCity(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <button type="button" className="btn-primary" onClick={() => setStep(2)}>
                <span>Continue to handoff</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>
          ) : (
            <div>
              <div
                style={{
                  marginBottom: 18,
                  paddingBottom: 12,
                  borderBottom: "1px solid var(--hairline)",
                  display: "flex",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: 8
                }}
              >
                <span className="mono">
                  {typology} / {scale} ({currency}) / {city}
                </span>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  style={{
                    background: "none",
                    border: 0,
                    padding: 0,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 4,
                    textDecoration: "underline",
                    fontSize: "0.82rem"
                  }}
                >
                  <ArrowLeft size={13} aria-hidden="true" />
                  <span>Edit scope</span>
                </button>
              </div>

              <div className="field-block">
                <label htmlFor="brief-name" className="mono spec-label">
                  Your name
                </label>
                <input
                  id="brief-name"
                  type="text"
                  className="field-input"
                  placeholder="Full name or studio"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="field-block">
                <label htmlFor="brief-note" className="mono spec-label">
                  Site location &amp; timeline
                </label>
                <textarea
                  id="brief-note"
                  className="field-textarea"
                  placeholder={siteConfig.copy.briefPlaceholder}
                  value={siteNote}
                  onChange={(e) => setSiteNote(e.target.value)}
                />
              </div>

              <div className="hero-cta-row">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <MessageCircle size={15} aria-hidden="true" />
                  <span>Open WhatsApp brief</span>
                </a>
                <a
                  href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(
                    `${typology} Brief in ${city}`
                  )}&body=${encodeURIComponent(
                    `Scale (${currency}): ${scale}\nName: ${name || "N/A"}\nNotes: ${siteNote || ""}`
                  )}`}
                  className="btn-ghost"
                >
                  Send via email
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
