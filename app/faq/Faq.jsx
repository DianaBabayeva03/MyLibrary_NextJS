"use client";

import { useState, useEffect, useRef } from "react";
import styles from "./Faq.module.scss";

const faqData = [
  {
    id: "collection-management",
    title: "Collection Management",
    items: [
      {
        id: "cm-1",
        question: "How do I add new books to my archive?",
        answer:
          "Adding to your collection is designed to be as tactile as placing a volume on a mahogany shelf. Navigate to the 'New Entry' portal where you can scan an ISBN or manually input bibliographic data. Our system automatically pulls high-fidelity covers and metadata from our global literary index.\n\nFor rare editions, you may upload custom photography and specify preservation notes directly within the entry form.",
        defaultOpen: true,
      },
      {
        id: "cm-2",
        question: "Can I import my existing library from other platforms?",
        answer:
          "Yes. We support seamless imports from all major platforms including Goodreads, LibraryThing, and StoryGraph. Simply export your library as a CSV and upload it through the Import Wizard.",
        defaultOpen: false,
      },
    ],
  },
  {
    id: "privacy-vaults",
    title: "Privacy & Vaults",
    items: [
      {
        id: "pv-1",
        question: "How private is my collection?",
        answer:
          "Your collection is entirely private by default. No titles, annotations, or reading habits are ever shared without your explicit consent. You may create shareable vaults for specific curated lists while keeping the rest sealed.",
        defaultOpen: false,
      },
    ],
    image: {
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuC0LY7j7bRa7TQDH5ikblC9qfyXYAQSqj-ZGxkhmFDn48EUfCpW8Oqjr8VIWmWVt1rCm5LP-PRIGoJYtzb8Q35gKXgzgThfhpPpUwZlUsb4d7kULrQsXjkeWlHWUr2N0lnUd1KoSiac6Jk2_lkfk1nZbeqLiCTfhz04lkDgJxg18ueAUkQKbF0WKsV5-b_pNvgC7SJGaimppuWL7uRaFRz91tmjJNRFAe2EYZ0nT30a3fTXXmFMy4bS8jSsCQVw2vSbVhEbtQO5MIw",
      alt: "Vault door",
      caption: "Your data,\nyour sanctuary.",
    },
  },
  {
    id: "digital-citations",
    title: "Digital Citations",
    items: [
      {
        id: "dc-1",
        question: "How do I store and use quotes?",
        answer:
          "Highlight any passage while reading and press the citation key to save it instantly. Quotes are tagged by source, author, and theme, making retrieval effortless.",
        defaultOpen: false,
      },
      {
        id: "dc-2",
        question: "Can I search through my saved quotes?",
        answer:
          "Absolutely. The citation search engine supports full-text search, tag filtering, and fuzzy matching across your entire quote library.",
        defaultOpen: false,
      },
    ],
  },
];

const chapters = [
  { id: "collection-management", label: "Collection Management" },
  { id: "privacy-vaults", label: "Privacy & Vaults" },
  { id: "digital-citations", label: "Digital Citations" },
];

function AccordionItem({ item }) {
  const [open, setOpen] = useState(item.defaultOpen || false);

  return (
    <div
      className={`${styles.accordionItem} ${open ? styles.accordionItemOpen : ""}`}
    >
      <button
        className={styles.accordionTrigger}
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
      >
        <span>{item.question}</span>
        <span
          className={`${styles.accordionIcon} ${open ? styles.accordionIconOpen : ""}`}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path
              d="M4 6L8 10L12 6"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </button>

      <div className={styles.accordionBody} aria-hidden={!open}>
        <div className={styles.accordionContent}>
          {item.answer.split("\n\n").map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Faq() {
  const [activeChapter, setActiveChapter] = useState("collection-management");
  const sectionRefs = useRef({});

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY + 120;
      let current = chapters[0].id;

      for (const chapter of chapters) {
        const el = sectionRefs.current[chapter.id];
        if (el && el.offsetTop <= scrollY) {
          current = chapter.id;
        }
      }
      setActiveChapter(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const el = sectionRefs.current[id];
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <div className={styles.faqPage}>
      <header className={styles.nav}>
        <a href="#" className={styles.navLogo}>
          Readora
        </a>
        <nav className={styles.navLinks}>
          <a href="#">Collections</a>
          <a href="#">Archives</a>
          <a href="#">About</a>
          <a href="#" className={styles.navLinkActive}>
            FAQ
          </a>
        </nav>
        <button className={styles.navUser} aria-label="Account">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <circle
              cx="12"
              cy="8"
              r="4"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M4 20c0-4 3.58-7 8-7s8 3 8 7"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </header>
      <div className={styles.faqPageContainer}>
        {/* HERO */}
        <section className={styles.hero}>
          <span className={styles.heroLabel}>Curated Assistance</span>
          <h1 className={styles.heroTitle}>
            Inquiry &amp;&nbsp;
            <br />
            Architecture.
          </h1>
          <p className={styles.heroSubtitle}>
            Everything you need to know about navigating your digital library.
            We treat your literary collection with the same reverence as a
            physical vault.
          </p>
        </section>

        {/* MAIN */}
        <main className={styles.main}>
          {/* SIDEBAR */}
          <aside className={styles.sidebar}>
            <p className={styles.sidebarLabel}>Chapters</p>
            <ul className={styles.sidebarList}>
              {chapters.map((ch) => (
                <li key={ch.id}>
                  <button
                    className={`${styles.sidebarLink} ${activeChapter === ch.id ? styles.sidebarLinkActive : ""}`}
                    onClick={() => scrollToSection(ch.id)}
                  >
                    {ch.label}
                  </button>
                </li>
              ))}
            </ul>
            <blockquote className={styles.sidebarQuote}>
              "The library is the only place where you can lose your mind and
              find your soul."
            </blockquote>
          </aside>

          {/* CONTENT */}
          <div className={styles.content}>
            {faqData.map((section) => (
              <section
                key={section.id}
                id={section.id}
                ref={(el) => (sectionRefs.current[section.id] = el)}
                className={styles.faqSection}
              >
                <div className={styles.sectionHeader}>
                  <span className={styles.sectionLine} />
                  <h2 className={styles.sectionTitle}>{section.title}</h2>
                </div>

                <div className={styles.accordionGroup}>
                  {section.items.map((item) => (
                    <AccordionItem key={item.id} item={item} />
                  ))}
                </div>

                {section.image && (
                  <div className={styles.vaultImage}>
                    <img src={section.image.src} alt={section.image.alt} />
                    <div className={styles.vaultImageCaption}>
                      {section.image.caption.split("\n").map((line, i) => (
                        <span key={i}>
                          {line}
                          {i < section.image.caption.split("\n").length - 1 && (
                            <br />
                          )}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </section>
            ))}

            {/* CTA */}
            <div className={styles.cta}>
              <div className={styles.ctaText}>
                <h3 className={styles.ctaTitle}>Still seeking clarity?</h3>
                <p className={styles.ctaDesc}>
                  Our curators are available for deeper technical inquiries or
                  archive management advice.
                </p>
              </div>
              <button className={styles.ctaButton}>Contact a Curator</button>
            </div>
          </div>
        </main>
      </div>

      {/* FOOTER
      <footer className={styles.footer}>
        <span className={styles.footerLogo}>Readora</span>
        <nav className={styles.footerLinks}>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Contact Us</a>
          <a href="#">About Us</a>
        </nav>
        <span className={styles.footerCopy}>
          © 2026 The Curated Archive. Built for the Modern Archivist.
        </span>
      </footer> */}
    </div>
  );
}
