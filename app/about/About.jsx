"use client";

import { useRouter } from "next/navigation";
import styles from "./About.module.scss";
import { LuBook } from "react-icons/lu";

export default function About() {
  const router = useRouter();

  return (
    <main className={styles.about}>
      <div className={styles.goBack}>
        <ul>
          <li onClick={() => router.push("/")}>
            <LuBook className={styles.luBook} />
            Readora
          </li>
        </ul>
      </div>

      <section className={styles.hero}>
        <div className={styles.heroLeft}>
          <span className={styles.label}>OUR GENESIS</span>
          <h1 className={styles.heroTitle}>
            A Sanctuary for the
            <br />
            <em>Digital Soul</em>
          </h1>
          <p className={styles.heroDesc}>
            The Archive is more than a database; it is a meticulously curated
            digital library designed for those who believe that literature is a
            legacy meant to be preserved with dignity and absolute privacy.
          </p>
        </div>

        <div className={styles.heroRight}>
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDVaNe-lWHMD_DmUxe_uLi2X0fyRTbXXUKuMtjs43-WBe3SRMiluD1MTvsA7kQ92mypeVa-mUlJrf89bfJhyYfQBNJ4gJ0O40a6_m4zV7lK02_MIzvdEmFLlLED1tIco7XlxySdJGiSXjewqb44f8WMTTS66OTsH3ksc7rDqqyqiFVdnfK4ljQP4w0YU7mGCWorHJJRqw0yzThh8x0T5vDh-YHiJRP5OBPZ-5raLJLiabOdkVhgEtAvm4WbEF8xiOm7fPq2EtzNMRI"
            alt="Ancient book"
            className={styles.heroImg}
          />
          <div className={styles.quoteCard}>
            <p>"Every collection is a mirror of its owner's mind."</p>
          </div>
        </div>
      </section>

      <section className={styles.preserving}>
        <div className={styles.preservingContainer}>
          <div className={styles.preservingLeft}>
            <h2>Preserving the Tactile in a Digital Age</h2>
            <p>
              We began with a simple observation: the digital world is often too
              loud, too public, and too ephemeral. Our mission is to provide a
              sanctuary where your personal collection can exist with the same
              permanence and gravitas as a physical private library.
            </p>
            <div className={styles.privacyBlock}>
              <strong>Absolute Privacy</strong>
              <p>
                Your literary journey is your own. The Archive employs
                end-to-end encryption and a strict no-social policy. We believe
                the most valuable conversations are the ones you have with your
                books.
              </p>
            </div>
          </div>

          <div className={styles.preservingImages}>
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBZUIKKMdCh2mmxy5ml4CamCD_vArL4QVjzIHWWYmHCEJajPFfmQEQ8FckCE9ls00wj-9IBoEc9P87jxley1Bx3ryU3Xk2GWxP6lvjuWfSbixg2xLG6PWJg2pyaILb_1Qx6ZmpawhkHEHL5rQVJQBWnPcnBTrHgsbG5PV3LbUcnWIaW5dqQJIGjvvp3kr2ijS5YzTZ_DoFaFZaadr-PhMfjaV2DpcxHS2Ztc9mAwFxysDVOn5CsCzr4BNxI3-ZCNfnh0golilNRfn0"
              alt="Typewriter"
              className={styles.imgSmall}
            />
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTyc48C4HvzvbFzy5pUZvtMQLXc9g1-FPRUf583yAxeq43NzwC8WfjLDRirun7w7xcZEzlfnG6c_3j5WdSnYLoxJTutGfkBB5hYbqK2zkO7M_pqrANCnQBXzZCt0a9hYJwIpqM5WDopPECkP4ubiLog69j4AWYKgLd-6mjEsfUqq7hcX6yvPCcKKVW_d0yPOzprZh2KWjs3RMroi-GbOuEpEjW4QZUoMq9I61IGSPV2LnScG2XnXagsIRNfM8LHzMDGrIQISPcf8A"
              alt="Stacked books"
              className={styles.imgBig}
            />
          </div>
        </div>
      </section>

      {/* ─── CREED ─── */}
      <section className={styles.creed}>
        <div className={styles.creedContainer}>
          <h2 className={styles.creedTitle}>The Modern Archivist's Creed</h2>
          <div className={styles.creedDivider} />

          <div className={styles.creedGrid}>
            {/* Card 1 – light */}
            <div className={`${styles.card} ${styles.cardLight}`}>
              <svg
                className={styles.cardIcon}
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M9 12h6M9 16h6M9 8h6M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
              </svg>
              <h3>Historical Integrity</h3>
              <p>
                We treat every entry as a historical record. Our metadata
                standards are modeled after prestigious national archives,
                ensuring your collection is searchable, structured, and
                future-proof.
              </p>
            </div>

            {/* Card 2 – dark brown */}
            <div className={`${styles.card} ${styles.cardDarkBrown}`}>
              <svg
                className={styles.cardIcon}
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              <h3>A Digital Fortress</h3>
              <p>
                Encrypted by default. Your data is never sold, indexed by search
                engines, or used for AI training. A true private sanctuary.
              </p>
            </div>

            {/* Card 3 – gray */}
            <div className={`${styles.card} ${styles.cardGray}`}>
              <svg
                className={styles.cardIcon}
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              <h3>Aesthetic Excellence</h3>
              <p>
                Interfaces designed to be invisible. We focus on the beauty of
                the book and the clarity of the text, removing all digital
                clutter.
              </p>
            </div>

            {/* Card 4 – teal with image */}
            <div className={`${styles.card} ${styles.cardTeal}`}>
              {/* öz şəkilini buraya yaz: /images/notebook.jpg */}
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAMVKgclhnBqL8rYtalvhHc8T3mjAZ-SMjdDM9aNuSFvNFD13meSkcSrfIso39iU3Z8bErOqcvOJV8XKowsfrfwvZaN6Kk6QKxNw6Ot6ixsGjis-xqN_isVzfk9CUeAQIO_mM2MGYfZ20m72-2Dg9bLXyY5z8Im7M_9Atax_B77lNMWL29UUvEpxS1rYA-QqMYoZ-cHF8pdNSqVLjs6EwaKnlb3fXEgHT5Y_mgtXZXZw4eY-CDNbWL2oQt9fNXiSLgsmpkxLt2-HHM"
                alt="Notebook on desk"
                className={styles.tealImg}
              />
              <div className={styles.tealContent}>
                <h3>The Human Connection</h3>
                <p>
                  The Archive is built by biblio-enthusiasts for
                  biblio-enthusiasts. We understand that a collection is not a
                  list of items; it is a timeline of a life spent reading.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className={styles.cta}>
        <h2>Begin Your Archive Today</h2>
        <p>
          Join a global community of modern archivists preserving history one
          book at a time.
        </p>
        <button className={styles.ctaBtn}>Create Your Sanctuary</button>
      </section>
    </main>
  );
}
