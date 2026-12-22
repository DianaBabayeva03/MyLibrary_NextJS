"use client";

import React from "react";
import styles from "./PrivacyPolicy.module.scss";
import { useRouter } from "next/navigation";

// ─── SVG Icon Components ──────────────────────────────────────────────────────

function UserIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-4 3.582-7 8-7s8 3 8 7" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg
      width="30"
      height="30"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

function CheckCircleIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}

function AccessIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <line x1="10" y1="9" x2="8" y2="9" />
    </svg>
  );
}

function ErasureIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
      <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
    </svg>
  );
}

function PortabilityIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="8 17 12 21 16 17" />
      <line x1="12" y1="12" x2="12" y2="21" />
      <path d="M20.88 18.09A5 5 0 0018 9h-1.26A8 8 0 103 16.29" />
    </svg>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function PrivacyPolicy() {
  const router = useRouter();
  return (
    <div className={styles.privacy}>
      {/* ── Navigation ─────────────────────────────────────────────────────── */}
      <nav className={styles.nav}>
        <span onClick={() => router.push("/")} className={styles.navLogo}>
          The Archive
        </span>
        <button className={styles.navUser} aria-label="User account">
          <UserIcon />
        </button>
      </nav>

      <div className={styles.privacyContainer}>
        {/* ── Hero ───────────────────────────────────────────────────────────── */}
        <section className={styles.hero}>
          <div className={styles.heroLeft}>
            <span className={styles.heroLabel}>Privacy Policy</span>
            <h1 className={styles.heroTitle}>
              Data Privacy
              <br />
              as a Sanctuary.
            </h1>
            <p className={styles.heroDesc}>
              At The Archive, your personal data is treated with the same
              reverence as a rare manuscript. We believe privacy is not a
              feature, but a foundational sanctuary for the modern archivist.
            </p>
          </div>
          <div className={styles.heroRight}>
            <img
              src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=900&q=80"
              alt="Library interior with arched windows"
              className={styles.heroImg}
            />
          </div>
        </section>

        {/* ── Data Collection ────────────────────────────────────────────────── */}
        <section className={styles.dataCollection}>
          <div className={styles.dataCollectionContainer}>
            <div className={styles.dataLeft}>
              <h2 className={styles.dataTitle}>Data Collection</h2>
              <p className={styles.dataSubtitle}>
                What we gather to curate your experience.
              </p>
              <div className={styles.dataLine} />
            </div>

            <div className={styles.dataDivider} />

            <div className={styles.dataRight}>
              <div className={styles.dataCard}>
                <h3 className={styles.dataCardTitle}>Core Archive Data</h3>
                <p className={styles.dataCardDesc}>
                  We collect only the essential information required to provide
                  you with a curated archiving experience. This includes your
                  name, institutional affiliation (if applicable), and email
                  address to facilitate secure access to your collections.
                </p>
                <ul className={styles.dataList}>
                  <li className={styles.dataItem}>
                    <span className={styles.dataItemIcon}>
                      <CheckCircleIcon />
                    </span>
                    <span>
                      <strong>Identification:</strong> Essential contact details
                      for account security.
                    </span>
                  </li>
                  <li className={styles.dataItem}>
                    <span className={styles.dataItemIcon}>
                      <CheckCircleIcon />
                    </span>
                    <span>
                      <strong>Collection Metadata:</strong> Title, dates, and
                      descriptions of your entries.
                    </span>
                  </li>
                  <li className={styles.dataItem}>
                    <span className={styles.dataItemIcon}>
                      <CheckCircleIcon />
                    </span>
                    <span>
                      <strong>Usage Metrics:</strong> Internal analytics to
                      improve the library interface.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ── Security Measures ──────────────────────────────────────────────── */}
        <section className={styles.security}>
          <div className={styles.securityContainer}>
            <h2 className={styles.securityTitle}>Security Measures</h2>
            <div className={styles.securityContent}>
              <div className={styles.securityLeft}>
                <div className={styles.securityIconWrap}>
                  <ShieldIcon />
                </div>
                <h3 className={styles.securitySubtitle}>The Digital Vault</h3>
                <p className={styles.securityDesc}>
                  Our servers utilize AES-256 encryption at rest and TLS 1.3 in
                  transit. Your data is housed in ISO 27001 certified
                  facilities, ensuring that your digital manuscripts are
                  protected by the highest standards of physical and cyber
                  security. We treat every data packet as a sensitive historical
                  artifact.
                </p>
              </div>

              <div className={styles.securityRight}>
                <div className={styles.securityCardDark}>
                  <h4 className={styles.securityCardTitle}>
                    Multi-Factor Authentication
                  </h4>
                  <p className={styles.securityCardDesc}>
                    Add an extra layer of protection to your archive with
                    biometric or hardware token verification.
                  </p>
                </div>
                <div className={styles.securityCardLight}>
                  <div className={styles.securityCardRow}>
                    <span className={styles.securityCardIcon}>
                      <MapPinIcon />
                    </span>
                    <h4 className={styles.securityCardTitle}>
                      Anonymized Logs
                    </h4>
                  </div>
                  <p className={styles.securityCardDesc}>
                    Server logs are stripped of PII within 24 hours to ensure
                    your browsing history remains yours alone.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── User Rights & Governance ────────────────────────────────────────── */}
        <section className={styles.rights}>
          <div className={styles.rightsContainer}>
            <div className={styles.rightsDecor} />
            <h2 className={styles.rightsTitle}>User Rights &amp; Governance</h2>
            <div className={styles.rightsGrid}>
              <div className={styles.rightsItem}>
                <div className={styles.rightsIconBox}>
                  <AccessIcon />
                </div>
                <h3 className={styles.rightsItemTitle}>The Right to Access</h3>
                <p className={styles.rightsItemDesc}>
                  Request a full transcription of every data point we hold
                  regarding your archive at any time.
                </p>
              </div>
              <div className={styles.rightsItem}>
                <div className={styles.rightsIconBox}>
                  <ErasureIcon />
                </div>
                <h3 className={styles.rightsItemTitle}>The Right to Erasure</h3>
                <p className={styles.rightsItemDesc}>
                  Exercise your right to be forgotten. Upon request, we will
                  purge your data from our primary vaults within 30 days.
                </p>
              </div>
              <div className={styles.rightsItem}>
                <div className={styles.rightsIconBox}>
                  <PortabilityIcon />
                </div>
                <h3 className={styles.rightsItemTitle}>Data Portability</h3>
                <p className={styles.rightsItemDesc}>
                  Your collections are yours. Export your archive in standard
                  JSON or CSV formats without friction.
                </p>
              </div>
            </div>

            <div className={styles.rightsFooter}>
              <span className={styles.rightsDate}>
                <em>Last Updated: October 24, 2023</em>
              </span>
              <button className={styles.rightsBtn}>
                <DownloadIcon />
                Download Policy as PDF
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* ── Footer ─────────────────────────────────────────────────────────── */}
      <footer className={styles.footer}>
        <div className={styles.footerContainer}>
          <div className={styles.footerLogo}>
            THE CURATED
            <br />
            ARCHIVE
          </div>
          <nav className={styles.footerNav}>
            <a href="#" className={styles.footerLink}>
              Privacy Policy
            </a>
            <a href="#" className={styles.footerLink}>
              Terms of Service
            </a>
            <a href="#" className={styles.footerLink}>
              Contact Us
            </a>
            <a href="#" className={styles.footerLink}>
              About Us
            </a>
          </nav>
          <p className={styles.footerCopy}>
            © 2024 The Curated Archive.
            <br />
            Built for the modern archivist.
          </p>
        </div>
      </footer>
    </div>
  );
}
