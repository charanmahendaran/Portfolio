"use client";

import { useEffect, useRef, useState } from "react";
import { credentials, type Credential } from "@/data/credentials";

const MIN_ZOOM = 75;
const MAX_ZOOM = 150;
const ZOOM_STEP = 25;

export default function Credentials() {
  const [selected, setSelected] = useState<Credential | null>(null);
  const [zoom, setZoom] = useState(100);
  const [closing, setClosing] = useState(false);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !selected) return;
    if (!dialog.open) dialog.showModal();
  }, [selected]);

  const openCertificate = (credential: Credential) => {
    setZoom(100);
    setClosing(false);
    setSelected(credential);
  };

  const closeDialog = () => {
    const dialog = dialogRef.current;
    if (!dialog?.open || closing) return;

    setClosing(true);
    window.setTimeout(() => {
      if (dialog.open) dialog.close();
    }, 200);
  };

  const changeZoom = (direction: -1 | 1) => {
    setZoom((current) =>
      Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, current + direction * ZOOM_STEP)),
    );
  };

  return (
    <section id="credentials" className="section">
      <div className="container-main w-full">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <div className="min-w-0">
            <span className="eyebrow">06 / Credentials</span>
            <h2 className="work-title mt-[clamp(40px,6vh,80px)] max-w-[900px] whitespace-normal">
              Learning in public.
            </h2>
          </div>
          <p className="max-w-[520px] shrink-0 text-sm leading-7 text-white/40 lg:mb-2 lg:w-[32%]">
            Certifications and workshops that have shaped the way I approach
            software, systems and engineering.
          </p>
        </div>

        <div className="mt-[clamp(70px,10vh,140px)] border-t border-white/10">
          {credentials.map((credential) => (
            <article
              key={`${credential.year}-${credential.title}`}
              className="group border-b border-white/10 py-8 transition-colors duration-300 md:py-10 lg:py-11"
            >
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-10">
                <div className="shrink-0 lg:w-[90px]">
                  <span className="font-mono text-[10px] tracking-[0.12em] text-white/30 transition-colors duration-300 group-hover:text-white/60">
                    {credential.year}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="max-w-3xl text-2xl font-medium tracking-[-0.035em] text-white transition-transform duration-300 group-hover:translate-x-1 md:text-3xl">
                    {credential.title}
                  </h3>
                  <p className="mt-2 text-[10px] uppercase tracking-[0.16em] text-white/30">
                    {credential.issuer}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 lg:max-w-[420px] lg:justify-end">
                  {credential.skills.map((skill) => (
                    <span
                      key={skill}
                      className="border border-white/10 px-2.5 py-1 text-[9px] uppercase tracking-[0.12em] text-white/35 transition-colors duration-300 group-hover:border-white/20 group-hover:text-white/55"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                {credential.certificateUrl && (
                  <button
                    type="button"
                    onClick={() => openCertificate(credential)}
                    className="action-button action-button--compact w-fit"
                    aria-label={`Preview certificate: ${credential.title}`}
                  >
                    Preview <span aria-hidden="true">↗</span>
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className={`certificate-dialog ${closing ? "is-closing" : ""}`}
        aria-label={
          selected
            ? `Certificate preview: ${selected.title}`
            : "Certificate preview"
        }
        onClose={() => {
          setSelected(null);
          setClosing(false);
        }}
        onClick={(event) => {
          if (event.target === dialogRef.current) closeDialog();
        }}
      >
        {selected?.certificateUrl && (
          <div className="certificate-window">
            <header className="certificate-window__header">
              <div className="certificate-window__title">
                <span className="certificate-window__document-icon" aria-hidden="true">
                  PDF
                </span>
                <div className="min-w-0">
                  <p className="truncate text-xs font-medium text-white/85">
                    {selected.title}
                  </p>
                  <p className="mt-1 truncate text-[9px] uppercase tracking-[0.13em] text-white/35">
                    {selected.issuer} · {selected.year}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeDialog}
                className="certificate-window__close"
                aria-label="Close certificate preview"
              >
                ×
              </button>
            </header>

            <div className="certificate-window__preview">
              <iframe
                key={`${selected.certificateUrl}-${zoom}`}
                src={`${selected.certificateUrl}#toolbar=0&navpanes=0&view=FitH&zoom=${zoom}`}
                title={`${selected.title} certificate preview`}
              />
            </div>

            <footer className="certificate-window__footer">
              <div className="certificate-zoom-controls" aria-label="Preview zoom controls">
                <button
                  type="button"
                  onClick={() => changeZoom(-1)}
                  disabled={zoom <= MIN_ZOOM}
                  aria-label="Zoom out"
                  title="Zoom out"
                >
                  −
                </button>
                <span aria-live="polite">{zoom}%</span>
                <button
                  type="button"
                  onClick={() => changeZoom(1)}
                  disabled={zoom >= MAX_ZOOM}
                  aria-label="Zoom in"
                  title="Zoom in"
                >
                  +
                </button>
              </div>

              <a
                href={selected.certificateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="action-button action-button--compact"
              >
                View PDF <span aria-hidden="true">↗</span>
              </a>
            </footer>
          </div>
        )}
      </dialog>
    </section>
  );
}
