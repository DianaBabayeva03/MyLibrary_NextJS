"use client";
import { useEffect, useState } from "react";
import styles from "./Dashboard.module.scss";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function Dashboard() {
  const router = useRouter();

  const [userName, setUserName] = useState("");
  const [books, setBooks] = useState([]);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      setUserName(user.name);
    }

    const fetchBooks = async () => {
      try {
        const { data } = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}/readora/books/getUserBooks`,
          {
            withCredentials: true,
          },
        );
        setBooks(data);
      } catch (err) {
        console.log(err.response?.data || err.message);
      }
    };
    fetchBooks();
  }, []);

  const recentlyAddedBooks = books
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 6); //men ancaq 6 dene kitabi gormek isteyirem son elave olunanlarda

  const totalBooks = books.length;
  const totalAuthors = new Set(books.map((book) => book.bookAuthor)).size;
  const totalGenres = new Set(books.map((book) => book.bookGenre)).size;
  const totalsBooksRaeds = books.filter(
    (book) => book.bookStatus === "read",
  ).length;

  const genreCounts = books.reduce((acc, b) => {
    acc[b.bookGenre] = (acc[b.bookGenre] || 0) + 1;
    return acc;
  }, {});
  const topGenres = Object.entries(genreCounts).map(([genre, count]) => ({
    genre,
    percent: Math.round((count / totalBooks) * 100),
  }));

  return (
    <>
      <section className={styles.welcome}>
        <div className={styles.welcomeContainer}>
          <div className={styles.welcomeUser}>
            <h1>Welcome back, {userName}!</h1>
            <p>Here's a look at your personal library.</p>
          </div>
          <div className={styles.addBook}>
            <button onClick={() => router.push("./addnewbook")}>
              + Add a New Book
            </button>
          </div>
        </div>
      </section>

      <div className={styles.recentlyAddedBooks}>
        <div className={styles.recentlyAddedBooksContainer}>
          <main className={styles.content}>
            <div className={styles.contentContainer}>
              <h2>Recently Added Books</h2>
              <div className={styles.booksCards}>
                {recentlyAddedBooks.map((book) => (
                  <div key={book._id} className={styles.bookCard}>
                    <div className={styles.bookCardImg}>
                      <img
                        src={
                          book.bookCover.startsWith("http")
                            ? book.bookCover
                            : `${process.env.NEXT_PUBLIC_API_URL}${book.bookCover}`
                        }
                        alt={book.bookTitle}
                      />
                    </div>
                    <div className={styles.bookCardText}>
                      <h3>{book.bookTitle}</h3>
                      <span>{book.bookAuthor}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </main>

          <aside className={styles.sidebar}>
            <div className={styles.sidebarContainer}>
              <h2>Your Library at a Glance</h2>
              <div className={styles.total}>
                <div className={styles.totalCard}>
                  <h3>{totalBooks}</h3>
                  <span>Total Books</span>
                </div>
                <div className={styles.totalCard}>
                  <h3>{totalAuthors}</h3>
                  <span>Authors</span>
                </div>
                <div className={styles.totalCard}>
                  <h3>{totalGenres}</h3>
                  <span>Genres</span>
                </div>
                <div className={styles.totalCard}>
                  <h3>{totalsBooksRaeds}</h3>
                  <span>Books Read</span>
                </div>
              </div>
              <div className={styles.topGenres}>
                <h2>Top Genres</h2>
                {topGenres.map((g) => (
                  <div key={g.genre} className={styles.genreItem}>
                    <div className={styles.genreHeader}>
                      <span>{g.genre}</span>
                      <span>{g.percent}%</span>
                    </div>
                    <div className={styles.genreBar}>
                      <div
                        className={styles.genreProgress}
                        style={{ width: `${g.percent}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}