"use client";

import { useEffect, useRef, useState } from "react";
import { ExternalLink, Minus, Plus, X } from "lucide-react";
import type { PDFDocumentProxy } from "pdfjs-dist";

import { credentials, type Credential } from "@/data/credentials";

const MIN_ZOOM = 75;
const MAX_ZOOM = 200;
const ZOOM_STEP = 25;

type PdfJsModule = typeof import("pdfjs-dist");

function CertificatePdfViewer({ url, zoom }: { url: string; zoom: number }) {
  const pagesRef = useRef<HTMLDivElement | null>(null);

  const [pdf, setPdf] = useState<PDFDocumentProxy | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );

  // Load the PDF only when the selected certificate changes.
  useEffect(() => {
    let cancelled = false;
    let loadingTask: ReturnType<PdfJsModule["getDocument"]> | null = null;

    setPdf(null);
    setStatus("loading");

    const loadPdf = async () => {
      try {
        const pdfjs = await import("pdfjs-dist");

        if (cancelled) return;

        pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.mjs";

        loadingTask = pdfjs.getDocument({ url });

        const document = await loadingTask.promise;

        if (cancelled) {
          await loadingTask.destroy();
          return;
        }

        setPdf(document);
      } catch (error) {
        if (!cancelled) {
          console.error("Certificate PDF loading failed:", error);
          setStatus("error");
        }
      }
    };

    void loadPdf();

    return () => {
      cancelled = true;

      if (loadingTask) {
        void loadingTask.destroy();
      }
    };
  }, [url]);

  // Re-render the already-loaded PDF when zoom changes.
  useEffect(() => {
    const pagesContainer = pagesRef.current;

    if (!pagesContainer || !pdf) return;

    let cancelled = false;
    const renderTasks: Array<{ cancel: () => void }> = [];

    const renderPages = async () => {
      pagesContainer.replaceChildren();
      setStatus("loading");

      try {
        const availableWidth = Math.max(pagesContainer.clientWidth - 32, 240);

        const outputScale = Math.min(window.devicePixelRatio || 1, 2);

        for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
          if (cancelled) return;

          const page = await pdf.getPage(pageNumber);

          if (cancelled) return;

          const baseViewport = page.getViewport({ scale: 1 });
          const fitScale = availableWidth / baseViewport.width;

          const viewport = page.getViewport({
            scale: fitScale * (zoom / 100),
          });

          const pageElement = document.createElement("div");

          pageElement.className = "certificate-pdf-page";
          pageElement.style.width = `${viewport.width}px`;
          pageElement.style.height = `${viewport.height}px`;
          pageElement.style.flexShrink = "0";

          const canvas = document.createElement("canvas");

          canvas.setAttribute("role", "img");
          canvas.setAttribute(
            "aria-label",
            `Certificate page ${pageNumber} of ${pdf.numPages}`,
          );

          canvas.width = Math.ceil(viewport.width * outputScale);
          canvas.height = Math.ceil(viewport.height * outputScale);

          canvas.style.width = `${viewport.width}px`;
          canvas.style.height = `${viewport.height}px`;

          pageElement.appendChild(canvas);
          pagesContainer.appendChild(pageElement);

          const context = canvas.getContext("2d", { alpha: false });

          if (!context) {
            throw new Error("Could not create the PDF canvas context.");
          }

          const renderTask = page.render({
            canvas,
            canvasContext: context,
            viewport,
            transform:
              outputScale !== 1
                ? [outputScale, 0, 0, outputScale, 0, 0]
                : undefined,
            background: "#ffffff",
          });

          renderTasks.push(renderTask);

          await renderTask.promise;
        }

        if (!cancelled) {
          setStatus("ready");
        }
      } catch (error) {
        if (!cancelled) {
          console.error("Certificate PDF rendering failed:", error);
          setStatus("error");
        }
      }
    };

    void renderPages();

    return () => {
      cancelled = true;

      renderTasks.forEach((task) => {
        try {
          task.cancel();
        } catch {
          // The render may already have completed.
        }
      });

      pagesContainer.replaceChildren();
    };
  }, [pdf, zoom]);

  return (
    <div className="certificate-pdf-viewer">
      {status !== "ready" && (
        <div
          className="certificate-pdf-status"
          role={status === "error" ? "alert" : "status"}
        >
          {status === "loading"
            ? "Rendering certificate…"
            : "Unable to preview this PDF. Use View PDF to open it separately."}
        </div>
      )}

      <div
        ref={pagesRef}
        className="certificate-pdf-pages"
        aria-label="Certificate pages"
      />
    </div>
  );
}

export default function Credentials() {
  const [selected, setSelected] = useState<Credential | null>(null);
  const [zoom, setZoom] = useState(100);
  const [closing, setClosing] = useState(false);

  const dialogRef = useRef<HTMLDialogElement | null>(null);

  // Open the native modal dialog.
  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog || !selected) return;

    if (!dialog.open) {
      dialog.showModal();
    }
  }, [selected]);

  // Lock the homepage while the certificate dialog is open.
  useEffect(() => {
    if (!selected) return;

    const scrollY = window.scrollY;
    const body = document.body;
    const html = document.documentElement;

    const previousBodyStyles = {
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      width: body.style.width,
      overflow: body.style.overflow,
    };

    const previousHtmlStyles = {
      overflow: html.style.overflow,
      overscrollBehavior: html.style.overscrollBehavior,
    };

    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    body.style.overflow = "hidden";

    html.style.overflow = "hidden";
    html.style.overscrollBehavior = "none";

    return () => {
      Object.assign(body.style, previousBodyStyles);
      Object.assign(html.style, previousHtmlStyles);

      window.scrollTo(0, scrollY);
    };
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
      if (dialog.open) {
        dialog.close();
      }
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
                    Preview <ExternalLink size={12} aria-hidden="true" />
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
          if (event.target === dialogRef.current) {
            closeDialog();
          }
        }}
      >
        {selected?.certificateUrl && (
          <div className="certificate-window">
            <header className="certificate-window__header">
              <div className="certificate-window__title">
                <span
                  className="certificate-window__document-icon"
                  aria-hidden="true"
                >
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
                <X size={18} strokeWidth={1.8} />
              </button>
            </header>

            <div className="certificate-window__preview">
              <CertificatePdfViewer url={selected.certificateUrl} zoom={zoom} />
            </div>

            <footer className="certificate-window__footer">
              <div
                className="certificate-zoom-controls"
                aria-label="Preview zoom controls"
              >
                <button
                  type="button"
                  onClick={() => changeZoom(-1)}
                  disabled={zoom <= MIN_ZOOM}
                  aria-label="Zoom out"
                  title="Zoom out"
                >
                  <Minus size={15} />
                </button>

                <span aria-live="polite">{zoom}%</span>

                <button
                  type="button"
                  onClick={() => changeZoom(1)}
                  disabled={zoom >= MAX_ZOOM}
                  aria-label="Zoom in"
                  title="Zoom in"
                >
                  <Plus size={15} />
                </button>
              </div>

              <a
                href={selected.certificateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="action-button action-button--compact"
              >
                View PDF <ExternalLink size={12} aria-hidden="true" />
              </a>
            </footer>
          </div>
        )}
      </dialog>
    </section>
  );
}
