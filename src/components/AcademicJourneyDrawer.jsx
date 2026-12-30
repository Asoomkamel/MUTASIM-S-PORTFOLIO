"use client";
import { useEffect, useRef, useState } from "react";
import { Award, ChevronLeft, ChevronRight, FileText, GraduationCap, Maximize2, X } from "lucide-react";
import { ACADEMIC_CERTIFICATES, ACADEMIC_SHIELDS } from "../data/academicJourney";

export default function AcademicJourneyDrawer({ open, onClose, isAr }) {
  const scrollRef = useRef(null);
  const certsSectionRef = useRef(null);
  const shieldsSectionRef = useRef(null);
  const [activeCertIdx, setActiveCertIdx] = useState(0);
  const [lightbox, setLightbox] = useState(null); // { list, index, kind }
  const [hasOpened, setHasOpened] = useState(false);

  useEffect(() => {
    if (open && !hasOpened) setHasOpened(true);
  }, [open, hasOpened]);

  // Lock body scroll & handle Escape key while drawer is open
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") {
        if (lightbox) {
          setLightbox(null);
        } else {
          onClose();
        }
      } else if (lightbox && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
        const delta = e.key === "ArrowRight" ? 1 : -1;
        setLightbox((cur) =>
          cur ? { ...cur, index: (cur.index + delta + cur.list.length) % cur.list.length } : null
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, lightbox, onClose]);

  // Track which certificate page is currently in view during continuous PDF-like scroll
  useEffect(() => {
    if (!open || !hasOpened || !scrollRef.current) return;
    const container = scrollRef.current;
    const nodes = container.querySelectorAll("[data-cert-idx]");
    if (!nodes.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        let best = null;
        for (const en of entries) {
          if (en.isIntersecting) {
            if (!best || en.intersectionRatio > best.intersectionRatio) best = en;
          }
        }
        if (best) {
          setActiveCertIdx(Number(best.target.getAttribute("data-cert-idx") || 0));
        }
      },
      { root: container, threshold: [0.25, 0.5, 0.75] }
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [open, hasOpened]);

  const jumpTo = (ref) => {
    if (ref.current) {
      ref.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const activeCert = ACADEMIC_CERTIFICATES[activeCertIdx] || ACADEMIC_CERTIFICATES[0];

  const renderYearLabel = (text) =>
    text.split(" · ").map((part, idx) => (
      <span key={idx}>
        {idx > 0 && " · "}
        <bdi>{part}</bdi>
      </span>
    ));

  return (
    <>
      {/* Dark Frosted Backdrop */}
      <div
        className={`acad-backdrop ${open ? "is-open" : ""}`}
        onClick={onClose}
        aria-hidden={!open}
      />

      {/* Left Slide-Over Drawer */}
      <aside
        className={`acad-drawer ${open ? "is-open" : ""}`}
        dir={isAr ? "rtl" : "ltr"}
        role="dialog"
        aria-modal="true"
        aria-label={isAr ? "المسيرة الأكاديمية والدروع والشهادات" : "Academic Journey, Shields & Certificates"}
        aria-hidden={!open}
      >
        {/* Top Sticky Header */}
        <header className="acad-header">
          <div className="acad-head-title">
            <span className="acad-emblem" aria-hidden="true">
              <GraduationCap size={19} />
            </span>
            <div>
              <h2>{isAr ? "مسيرتي الأكاديمية" : "My Academic Journey"}</h2>
              <p>
                {isAr
                  ? `${ACADEMIC_SHIELDS.length} دروع تكريم · ${ACADEMIC_CERTIFICATES.length} شهادة مرتبة من الأقدم (2009) إلى الأحدث (2026)`
                  : `${ACADEMIC_SHIELDS.length} Honor Shields · ${ACADEMIC_CERTIFICATES.length} Certificates (Oldest 2009 → Newest 2026)`}
              </p>
            </div>
          </div>

          <div className="acad-head-tools">
            <button
              type="button"
              className="acad-pill-btn"
              onClick={() => jumpTo(shieldsSectionRef)}
            >
              <Award size={14} />
              <span>{isAr ? `الدروع (${ACADEMIC_SHIELDS.length})` : `Shields (${ACADEMIC_SHIELDS.length})`}</span>
            </button>
            <button
              type="button"
              className="acad-pill-btn"
              onClick={() => jumpTo(certsSectionRef)}
            >
              <FileText size={14} />
              <span>{isAr ? `الشهادات (${ACADEMIC_CERTIFICATES.length})` : `Certificates (${ACADEMIC_CERTIFICATES.length})`}</span>
            </button>
            <button
              type="button"
              className="acad-close-btn"
              onClick={onClose}
              aria-label={isAr ? "إغلاق" : "Close"}
            >
              <X size={18} />
            </button>
          </div>
        </header>

        {/* Scrollable Drawer Body */}
        <div className="acad-body" ref={scrollRef}>
          {hasOpened && (
            <>
              {/* SECTION 1: THE 5 HONOR SHIELDS SHOWCASE */}
              <section className="acad-shields-section" ref={shieldsSectionRef}>
                <div className="acad-section-head">
                  <div>
                    <span className="acad-kicker">
                      {isAr ? "01 · منصة الشرف والتكريم" : "01 · HALL OF HONOR"}
                    </span>
                    <h3>{isAr ? "الدروع الخمسة — التفوق والوفاء" : "Five Academic & Service Honor Shields"}</h3>
                  </div>
                  <span className="acad-hint">
                    {isAr ? "اضغط على أي درع للتكبير" : "Click any shield to zoom"}
                  </span>
                </div>

                <div className="acad-shields-stage">
                  {ACADEMIC_SHIELDS.map((sh, idx) => (
                    <button
                      key={sh.id}
                      type="button"
                      className="acad-shield-card"
                      style={{ "--sh-delay": `${idx * 85}ms` }}
                      onClick={() =>
                        setLightbox({ list: ACADEMIC_SHIELDS, index: idx, kind: "shield" })
                      }
                    >
                      <div className="acad-shield-frame">
                        <img
                          src={sh.image}
                          alt={isAr ? sh.titleAr : sh.titleEn}
                          loading="eager"
                          decoding="async"
                        />
                        <span className="acad-shield-sheen" aria-hidden="true" />
                        <span className="acad-shield-rank">
                          {isAr ? sh.rankAr : sh.rankEn}
                        </span>
                        <span className="acad-zoom-hint" aria-hidden="true">
                          <Maximize2 size={13} />
                        </span>
                      </div>
                      <div className="acad-shield-meta">
                        <span className="acad-shield-year">
                          {renderYearLabel(isAr ? sh.year : sh.yearEn)}
                        </span>
                        <strong>{isAr ? sh.titleAr : sh.titleEn}</strong>
                        <small>{isAr ? sh.subtitleAr : sh.subtitleEn}</small>
                      </div>
                    </button>
                  ))}
                </div>
              </section>

              {/* SECTION 2: CONTINUOUS ZERO-GAP PDF-STYLE CERTIFICATE STREAM (OLDEST -> NEWEST) */}
              <section className="acad-pdf-section" ref={certsSectionRef}>
                <div className="acad-pdf-sticky-bar">
                  <div className="acad-pdf-bar-left">
                    <FileText size={15} />
                    <span className="acad-pdf-title">
                      {isAr
                        ? "الشهادات (عرض متصل كملف PDF — من الأقدم إلى الأحدث)"
                        : "Certificates (Seamless PDF Stream — Oldest to Newest)"}
                    </span>
                  </div>
                  <div className="acad-pdf-bar-right">
                    <span className="acad-pdf-current" dir="ltr" title={isAr ? activeCert.titleAr : activeCert.titleEn}>
                      {activeCert.year}
                    </span>
                    <span className="acad-pdf-counter" dir="ltr">
                      {activeCertIdx + 1} / {ACADEMIC_CERTIFICATES.length}
                    </span>
                  </div>
                </div>

                {/* ZERO-GAP CONTINUOUS CERTIFICATE STACK */}
                <div className="acad-pdf-stream">
                  {ACADEMIC_CERTIFICATES.map((cert, idx) => (
                    <figure
                      key={cert.id}
                      className="acad-pdf-page"
                      data-cert-idx={idx}
                      onClick={() =>
                        setLightbox({ list: ACADEMIC_CERTIFICATES, index: idx, kind: "cert" })
                      }
                    >
                      <img
                        src={cert.image}
                        alt={`${cert.year} — ${isAr ? cert.titleAr : cert.titleEn}`}
                        loading={idx < 6 ? "eager" : "lazy"}
                        decoding="async"
                      />
                      <figcaption className="acad-page-hover-tag">
                        <span dir="ltr">#{String(idx + 1).padStart(2, "0")} · {cert.year}</span>
                        <span>{isAr ? cert.titleAr : cert.titleEn}</span>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            </>
          )}
        </div>
      </aside>

      {/* Fullscreen Zoom Lightbox for Shields & Certificates */}
      {lightbox && (
        <div
          className="acad-lightbox"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="acad-lb-inner" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="acad-lb-close"
              onClick={() => setLightbox(null)}
              aria-label="Close zoom"
            >
              <X size={20} />
            </button>
            <button
              type="button"
              className="acad-lb-nav prev"
              onClick={() =>
                setLightbox((cur) => ({
                  ...cur,
                  index: (cur.index - 1 + cur.list.length) % cur.list.length,
                }))
              }
              aria-label="Previous"
            >
              <ChevronLeft size={22} />
            </button>
            <img
              src={lightbox.list[lightbox.index].image}
              alt={
                isAr
                  ? lightbox.list[lightbox.index].titleAr
                  : lightbox.list[lightbox.index].titleEn
              }
            />
            <button
              type="button"
              className="acad-lb-nav next"
              onClick={() =>
                setLightbox((cur) => ({
                  ...cur,
                  index: (cur.index + 1) % cur.list.length,
                }))
              }
              aria-label="Next"
            >
              <ChevronRight size={22} />
            </button>
            <div className="acad-lb-caption" dir={isAr ? "rtl" : "ltr"}>
              <span className="acad-lb-idx">
                <bdi dir="ltr">{lightbox.index + 1} / {lightbox.list.length}</bdi> ·{" "}
                {renderYearLabel(
                  isAr
                    ? lightbox.list[lightbox.index].year
                    : lightbox.list[lightbox.index].yearEn || lightbox.list[lightbox.index].year
                )}
              </span>
              <strong>
                {isAr
                  ? lightbox.list[lightbox.index].titleAr
                  : lightbox.list[lightbox.index].titleEn}
              </strong>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
