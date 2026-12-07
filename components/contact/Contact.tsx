"use client";

import { useState } from "react";

import Footer from "@/components/layout/Footer";

const email = "charanmahendaran@gmail.com";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="contact-section relative overflow-x-clip bg-[#0a0a0a]"
    >
      <div className="container-main contact-layout">
        {/* Contact introduction */}
        <div className="contact-intro">
          <span className="eyebrow">08 / Contact</span>

          <h2 className="contact-heading">
            LET&apos;S BUILD
            <br />
            <span className="text-white/25">SOMETHING WORTH REMEMBERING.</span>
          </h2>

          <p className="contact-description">
            Have an idea, a problem worth solving, or something interesting you
            want to build?
          </p>
        </div>

        {/* Contact details — always visible */}
        <div className="contact-details">
          <div className="contact-inquiries">
            <span className="contact-label">Direct inquiries</span>

            <button
              type="button"
              onClick={copyEmail}
              className="contact-email group"
              aria-label="Copy email address"
            >
              <span>{email}</span>

              <span className="contact-email-arrow" aria-hidden="true">
                {copied ? "✓" : "↗"}
              </span>

              <span
                className={`contact-copied ${copied ? "is-visible" : ""}`}
                aria-live="polite"
              >
                Copied
              </span>
            </button>

            <p className="contact-availability">
              Available for full-time roles
            </p>
          </div>

          <div className="contact-connect">
            <span className="contact-label">Connect &amp; resume</span>

            <div className="contact-actions">
              <div>
                <a
                  href="https://github.com/charanmahendaran"
                  target="_blank"
                  rel="noreferrer"
                  className="action-button"
                >
                  GitHub <span aria-hidden="true">↗</span>
                </a>

                <a
                  href="https://www.linkedin.com/in/charanmahendaran/"
                  target="_blank"
                  rel="noreferrer"
                  className="action-button"
                >
                  LinkedIn <span aria-hidden="true">↗</span>
                </a>
              </div>

              <div>
                <a
                  href="/resume/Charan-Mahendaran-Resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="action-button"
                >
                  Resume <span aria-hidden="true">↗</span>
                </a>

                <a
                  href="/resume/Charan-Mahendaran-Resume.pdf"
                  download
                  className="action-button"
                >
                  Download <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </section>
  );
}
