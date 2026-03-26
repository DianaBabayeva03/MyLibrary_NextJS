"use client";
import { useEffect, useState } from "react";
import styles from "./Authors.module.scss";
import { useRouter } from "next/navigation";
import axios from "axios";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function Authors() {
  const [authors, setAuthors] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchAuthors = async () => {
      try {
        const res = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}/readora/authors`,
          { withCredentials: true }
        );
        setAuthors(res.data.authors || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAuthors();
  }, []);

  // Ad və soyaddan baş hərflər
  const getInitials = (name) => {
    if (!name) return "?";
    const parts = name.trim().split(" ");
    if (parts.length === 1) return parts[0][0].toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  return (
    <ProtectedRoute>
      <main className={styles.authorsPage}>
        <div className={styles.container}>
          <div className={styles.pageHeader}>
            <h1>Authors</h1>
            <p>A world shaped by their words, revived with every page.</p>
          </div>

          {loading ? (
            <div className={styles.loadingGrid}>
              {[...Array(6)].map((_, i) => (
                <div key={i} className={styles.skeletonCard} />
              ))}
            </div>
          ) : (
            <div className={styles.authorsGrid}>
              {authors.map((author, i) => (
                <div
                  key={author._id || i}
                  className={styles.authorCard}
                  onClick={() => router.push(`/authors/${encodeURIComponent(author.name)}`)}
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  <div className={styles.avatarWrap}>
                    {author.avatar ? (
                      <img
                        src={
                          author.avatar.startsWith("http")
                            ? author.avatar
                            : `${process.env.NEXT_PUBLIC_API_URL}${author.avatar}`
                        }
                        alt={author.name}
                        className={styles.avatarImg}
                        onError={(e) => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }}
                      />
                    ) : null}
                    <span className={styles.initials} style={author.avatar ? { display: "none" } : {}}>
                      {getInitials(author.name)}
                    </span>
                  </div>
                  <h3 className={styles.authorName}>{author.name}</h3>
                  <span className={styles.bookCount}>{author.bookCount ?? author.books?.length ?? 0} book</span>
                </div>
              ))}

              {/* Yeni Müəllif Əlavə Et */}
              {/* <div
                className={`${styles.authorCard} ${styles.addCard}`}
                onClick={() => router.push("/authors/add")}
              >
                <div className={styles.addIcon}>+</div>
                <span className={styles.addLabel}>Yeni Müəllif Əlavə Et</span>
              </div> */}
            </div>
          )}
        </div>
      </main>
    </ProtectedRoute>
  );
}