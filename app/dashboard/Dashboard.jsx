"use client";
import { useEffect, useState } from "react";
import styles from "./Dashboard.module.scss";
import { useRouter } from "next/navigation";

export default function Dashboard() {

  const router = useRouter();

  const [userName, setUserName] = useState("");
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      setUserName(user.username);
    }
  }, []);

  // Mock Books
  const books = [
    {
      id: 1,
      title: "The Hobbit",
      author: "J.R.R. Tolkien",
      cover: "https://m.media-amazon.com/images/I/81uEDUfKBZL.jpg",
      genre: "Fantasy",
      read: true,
      addedAt: "2026-01-01",
    },
    {
      id: 2,
      title: "Dune",
      author: "Frank Herbert",
      cover: "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1555447414i/44767458.jpg",
      genre: "Science Fiction",
      read: true,
      addedAt: "2026-01-02",
    },
    {
      id: 3,
      title: "Pride and Prejudice",
      author: "Jane Austen",
      cover: "https://images.penguinrandomhouse.com/cover/9780593622452",
      genre: "Romance",
      read: false,
      addedAt: "2026-01-03",
    },
    {
      id: 4,
      title: "1984",
      author: "George Orwell",
      cover: "https://i.dr.com.tr/cache/500x400-0/originals/0001904165001-1.jpg",
      genre: "Dystopian",
      read: false,
      addedAt: "2026-01-04",
    },
    {
      id: 5,
      title: "Harry Potter",
      author: "J.K. Rowling",
      cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3TO70YgJzFlvu80yyvff78mDUESHFYolpRw&s",
      genre: "Fantasy",
      read: true,
      addedAt: "2026-01-05",
    },
    {
      id: 6,
      title: "The Martian",
      author: "Andy Weir",
      cover: "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1413706054i/18007564.jpg",
      genre: "Science Fiction",
      read: false,
      addedAt: "2026-01-06",
    },
    {
      id: 7,
      title: "Amok",
      author: "Stefan Zweig",
      cover: "https://m.media-amazon.com/images/I/91impn9PpTL._UF1000,1000_QL80_.jpg",
      genre: "Psychological Fiction",
      read: true,
      addedAt: "2026-01-07",
    },
    {
      id: 8,
      title: "The Psychiatrist",
      author: "Wulf Dorn",
      cover: "https://m.media-amazon.com/images/I/61z7mkVvItL._AC_UF1000,1000_QL80_.jpg",
      genre: "Psychological Thriller",
      read: false,
      addedAt: "2026-01-08",
    },
  ];

  const recentlyAddedBooks = books.sort(
    (a, b) => new Date(b.addedAt) - new Date(a.addedAt)
  ).slice(0,6); //men ancaq 6 dene kitabi gormek isteyirem son elave olunanlarda

  const totalBooks = books.length;
  const totalAuthors = new Set(books.map(book => book.author)).size;
  const totalGenres = new Set(books.map(book => book.genre)).size;
  const totalsBooksRaeds = books.filter(book => book.read).length;

  const genreCounts = books.reduce((acc, b) => { acc[b.genre] = (acc[b.genre]||0)+1; return acc; }, {});
  const topGenres = Object.entries(genreCounts).map(([genre,count])=>({genre,percent:Math.round(count/totalBooks*100)}));

  return (
    <>
      <section className={styles.welcome}>
        <div className={styles.welcomeContainer}>
          <div className={styles.welcomeUser}>
            <h1>Welcome back, {userName}!</h1>
            <p>Here's a look at your personal library.</p>
          </div>
          <div className={styles.addBook}>
            <button onClick={()=>router.push("./addnewbook")}>+ Add a New Book</button>
          </div>
        </div>
      </section>

      <div className={styles.recentlyAddedBooks}>
        <div className={styles.recentlyAddedBooksContainer}>
          <main className={styles.content}>
          <div className={styles.contentContainer}>
            <h2>Recently Added Books</h2>
            <div className={styles.booksCards}>
              {recentlyAddedBooks.map(book => (
                <div key={book.id} className={styles.bookCard}>
                  <div className={styles.bookCardImg}>
                    <img src={book.cover} alt={book.title} />
                  </div>
                  <div className={styles.bookCardText}>
                    <h3>{book.title}</h3>
                    <span>{book.author}</span>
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
              {topGenres.map(g=>(
              <div key={g.genre} className={styles.genreItem}>
                <div className={styles.genreHeader}>
                  <span>{g.genre}</span>
                  <span>{g.percent}%</span>
                </div>
                <div className={styles.genreBar}>
                  <div className={styles.genreProgress} style={{width:`${g.percent}%`}}></div>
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
