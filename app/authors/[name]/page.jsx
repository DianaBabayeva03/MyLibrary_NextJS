"use client";
import { useEffect, useState } from "react";
import styles from "./AuthorDetail.module.scss";
import { useRouter, useParams } from "next/navigation";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { IoBook } from "react-icons/io5";
import { BsPinAngleFill } from "react-icons/bs";
import { MdDelete } from "react-icons/md";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function AuthorDetail() {
  const [books, setBooks] = useState([]);
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState("");
  const [loading, setLoading] = useState(true);
  const [featuredNote, setFeaturedNote] = useState(null);
  const [pendingDeleteId, setPendingDeleteId] = useState(null);

  const router = useRouter();
  const params = useParams();
  const encodedName = params?.name || "";
  const authorName = decodeURIComponent(encodedName);

  const lsKey = encodedName ? `featuredNote_${encodedName}` : null;

  useEffect(() => {
    const fetchData = async () => {
      if (!encodedName) return;
      console.log(encodedName, authorName);
      try {
        const booksRes = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}/readora/authors/${encodeURIComponent(authorName)}/books`,
          { withCredentials: true },
        );
        const notesRes = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}/readora/authors/${encodeURIComponent(authorName)}/notes`,
          { withCredentials: true },
        );
        setBooks(booksRes.data.books || []);
        const fetchedNotes = notesRes.data.notes || [];
        setNotes(fetchedNotes);

        const serverFeatured = fetchedNotes.find((n) => n.featured);
        if (serverFeatured) {
          setFeaturedNote(serverFeatured);
          if (lsKey)
            localStorage.setItem(lsKey, JSON.stringify(serverFeatured));
        } else if (lsKey) {
          try {
            const stored = localStorage.getItem(lsKey);
            if (stored) {
              const parsed = JSON.parse(stored);
              const stillExists = fetchedNotes.find(
                (n) => n._id === parsed._id,
              );
              if (stillExists) setFeaturedNote(stillExists);
              else localStorage.removeItem(lsKey);
            }
          } catch {
            localStorage.removeItem(lsKey);
          }
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [encodedName]);

  const handleSaveNote = async () => {
    if (!newNote.trim()) return;
    try {
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/readora/authors/${encodedName}/notes`,
        { content: newNote },
        { withCredentials: true },
      );
      setNotes((prev) => [...(res.data.note ? [res.data.note] : []), ...prev]);
      setNewNote("");
      toast.success("Qeyd yadda saxlandı!");
    } catch (err) {
      toast.error("Xəta baş verdi!");
    }
  };

  const handleDeleteNote = async (noteId) => {
    try {
      await axios.delete(
        `${process.env.NEXT_PUBLIC_API_URL}/readora/authors/${encodedName}/notes/${noteId}`,
        { withCredentials: true },
      );
      setNotes((prev) => prev.filter((n) => n._id !== noteId));
      if (featuredNote?._id === noteId) {
        setFeaturedNote(null);
        if (lsKey) localStorage.removeItem(lsKey);
      }
      setPendingDeleteId(null);
      toast.success("Qeyd silindi!");
    } catch (err) {
      toast.error("Xəta baş verdi!");
    }
  };

  // const handleFeatureNote = async (note) => {
  //   const isAlreadyFeatured = featuredNote?._id === note._id;
  //   const next = isAlreadyFeatured ? null : note;
  //   setFeaturedNote(next);
  //   if (lsKey) {
  //     if (next) localStorage.setItem(lsKey, JSON.stringify(next));
  //     else localStorage.removeItem(lsKey);
  //   }
  //   try {
  //     await axios.patch(
  //       `${process.env.NEXT_PUBLIC_API_URL}/readora/authors/${encodedName}/notes/${note._id}/feature`,
  //       { featured: !isAlreadyFeatured },
  //       { withCredentials: true },
  //     );
  //   } catch {
  //     // optimistic
  //   }
  //   toast.success(
  //     isAlreadyFeatured ? "Seçim ləğv edildi!" : "Qeyd öne çıxarıldı!",
  //   );
  // };

  const handleFeatureNote = async (note) => {
    const isAlreadyFeatured = featuredNote?._id === note._id;
    const next = isAlreadyFeatured ? null : note;

    try {
      await axios.patch(
        `${process.env.NEXT_PUBLIC_API_URL}/readora/authors/${encodeURIComponent(authorName)}/notes/${note._id}/feature`,
        { featured: !isAlreadyFeatured },
        { withCredentials: true },
      );

      setFeaturedNote(next);

      if (lsKey) {
        if (next) {
          localStorage.setItem(lsKey, JSON.stringify(next));
        } else {
          localStorage.removeItem(lsKey);
        }
      }

      toast.success(
        isAlreadyFeatured ? "Seçim ləğv edildi!" : "Qeyd önə çıxarıldı!",
      );
    } catch (err) {
      console.error("Feature note error:", err);
      toast.error("Qeyd yenilənərkən xəta baş verdi!");
    }
  };
  const imgSrc = (src) =>
    !src
      ? null
      : src.startsWith("http") || src.startsWith("blob:")
        ? src
        : `${process.env.NEXT_PUBLIC_API_URL}${src}`;

  if (loading) return <div className={styles.loading}>Loading...</div>;

  return (
    <ProtectedRoute>
      <main className={styles.authorDetail}>
        <ToastContainer position="top-right" autoClose={3000} />

        {pendingDeleteId && (
          <div className={styles.deleteOverlay}>
            <div className={styles.deleteDialog}>
              <p>Are you sure you want to delete this note?</p>
              <div className={styles.deleteDialogActions}>
                <button
                  className={styles.deleteConfirmBtn}
                  onClick={() => handleDeleteNote(pendingDeleteId)}
                >
                  Delete
                </button>
                <button
                  className={styles.deleteCancelBtn}
                  onClick={() => setPendingDeleteId(null)}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        <div className={styles.container}>
          {/* Breadcrumb */}
          <nav className={styles.breadcrumb}>
            <span onClick={() => router.push("/authors")}>Authors</span>
            <span className={styles.sep}>›</span>
            <span className={styles.current}>{authorName}</span>
          </nav>

          {/* Top Section */}
          <div className={styles.topSection}>
            <div className={styles.authorInfo}>
              <h1 className={styles.authorName}>{authorName}</h1>

              {/* Featured note shown under author name */}
              {featuredNote && (
                <div className={styles.featuredNoteBlock}>
                  <span className={styles.featuredNoteLabel}>
                    <BsPinAngleFill className={styles.icon} /> Featured Note
                  </span>
                  {featuredNote.type === "quote" ? (
                    <blockquote className={styles.featuredNoteQuote}>
                      <span className={styles.featuredQuoteIcon}>"</span>
                      {featuredNote.content}
                      {featuredNote.author && (
                        <cite className={styles.featuredQuoteAuthor}>
                          — {featuredNote.author.toUpperCase()}
                        </cite>
                      )}
                    </blockquote>
                  ) : (
                    <p className={styles.featuredNoteText}>
                      {featuredNote.content}
                    </p>
                  )}
                  <button
                    className={styles.featuredNoteRemove}
                    onClick={() => handleFeatureNote(featuredNote)}
                  >
                    Remove Feature
                  </button>
                </div>
              )}
            </div>

            {/* Stats Card */}
            <div className={styles.statsCard}>
              <span className={styles.bookIcon}>
                <IoBook />
              </span>
              <span className={styles.statNumber}>{books.length}</span>
              <span className={styles.statLabel}>book in my library</span>
            </div>
          </div>

          {/* Books Section */}
          <section className={styles.booksSection}>
            <div className={styles.sectionHeader}>
              <div>
                <h2>Books in My Library</h2>
                <p>{authorName}'s Collection</p>
              </div>
              <button
                className={styles.allBooksBtn}
                onClick={() => router.push("/library")}
              >
                My Library
              </button>
            </div>

            <div className={styles.booksGrid}>
              {books.map((book, i) => (
                <div
                  key={book._id || i}
                  className={styles.bookCard}
                  onClick={() => router.push(`/bookdetails/${book._id}`)}
                >
                  <div className={styles.bookCover}>
                    {imgSrc(book.cover || book.image) ? (
                      <img
                        src={imgSrc(book.cover || book.image)}
                        alt={book.title}
                        onError={(e) => {
                          e.target.style.display = "none";
                        }}
                      />
                    ) : (
                      <div className={styles.noCover}>{book.title?.[0]}</div>
                    )}
                    {book.status && (
                      <span
                        className={`${styles.statusBadge} ${styles[book.status?.toLowerCase()]}`}
                      >
                        {book.status === "read"
                          ? "✓"
                          : book.status === "reading"
                            ? "▶"
                            : "ⴵ"}
                      </span>
                    )}
                  </div>
                  <p className={styles.bookTitle}>{book.title}</p>
                  <span className={styles.bookStatus}>
                    {book.status === "read"
                      ? "READ"
                      : book.status === "reading"
                        ? "READING"
                        : "NOT READ"}
                  </span>
                </div>
              ))}

              {/* Add new book */}
              <div
                className={styles.bookCard}
                onClick={() => router.push("/addnewbook")}
              >
                <div className={`${styles.bookCover} ${styles.addBook}`}>
                  <span>+</span>
                </div>
                <p className={styles.bookTitle} style={{ color: "#9b8870" }}>
                  Add New Book...
                </p>
                <span className={styles.bookStatus}>LIBRARY</span>
              </div>
            </div>
          </section>

          {/* Notes Section */}
          <section className={styles.notesSection}>
            <div className={styles.notesCard}>
              <div className={styles.notesHeader}>
                <div>
                  <h2>Notes about the Author</h2>
                  <p>Snippets from my personal journal</p>
                </div>
                {notes[0]?.date && (
                  <span className={styles.noteDate}>
                    Date:{" "}
                    {new Date(notes[0].date).toLocaleDateString("az-AZ", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </span>
                )}
              </div>
              <hr className={styles.divider} />

              <div className={styles.notesList}>
                {notes.map((note, i) => (
                  <div key={note._id || i} className={styles.noteItem}>
                    <div className={styles.noteDot} />
                    <div className={styles.noteContent}>
                      {note.type === "quote" ? (
                        <div className={styles.quoteBlock}>
                          <span className={styles.quoteIcon}>"</span>
                          <p className={styles.quoteText}>{note.content}</p>
                          {note.author && (
                            <span className={styles.quoteAuthor}>
                              — {note.author.toUpperCase()}
                            </span>
                          )}
                        </div>
                      ) : (
                        <>
                          {note.title && (
                            <h4 className={styles.noteTitle}>{note.title}</h4>
                          )}
                          <p className={styles.noteText}>{note.content}</p>
                        </>
                      )}

                      <div className={styles.noteActions}>
                        <button
                          className={`${styles.noteActionBtn} ${styles.featureBtn} ${featuredNote?._id === note._id ? styles.featured : ""}`}
                          onClick={() => handleFeatureNote(note)}
                          title={
                            featuredNote?._id === note._id
                              ? "Remove Feature"
                              : "Feature Note"
                          }
                        >
                          {" "}
                          <span>
                            <BsPinAngleFill />
                          </span>
                          {featuredNote?._id === note._id
                            ? "Featured"
                            : "Feature Note"}
                        </button>
                        <button
                          className={`${styles.noteActionBtn} ${styles.deleteNoteBtn}`}
                          onClick={() => setPendingDeleteId(note._id)}
                          title="Sil"
                        >
                          <span>
                            <MdDelete />
                          </span>{" "}
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* New Note Input */}
              <div className={styles.newNote}>
                <div className={styles.newNoteDot} />
                <div className={styles.newNoteInput}>
                  <textarea
                    placeholder="Record a new note..."
                    value={newNote}
                    onChange={(e) => setNewNote(e.target.value)}
                    rows={3}
                  />
                </div>
              </div>

              <div className={styles.notesFooter}>
                <button className={styles.saveBtn} onClick={handleSaveNote}>
                  Save Note
                </button>
              </div>
            </div>
          </section>
        </div>
      </main>
    </ProtectedRoute>
  );
}
