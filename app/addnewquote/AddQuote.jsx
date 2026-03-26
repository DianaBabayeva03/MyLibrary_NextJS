"use client";

import { FaBackspace, FaQuoteLeft, FaShare } from "react-icons/fa";
import styles from "./AddQuote.module.scss";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast, ToastContainer } from "react-toastify";
import axios from "axios";

export default function AddQuote() {
  const router = useRouter();
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [quoteText, setQuoteText] = useState("");
  const [quotePage, setQuotePage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}/readora/books/getUserBooks`,
          { withCredentials: true }
        );
        setBooks(res.data);
      } catch (err) {
        if (err.response?.status === 401) {
          toast.error("Login olunmalidir!");
          router.push("/login");
        } else {
          console.log(err);
          toast.error("Kitablar yüklenmədi!");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, [router]);

  const handleSelectBook = (book) => setSelectedBook(book);

  const handleShareQuote = async () => {
    if (!selectedBook || !quoteText) {
      toast.error("Kitab və sitat mətni seçilməlidir!");
      return;
    }

    try {
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/readora/quotes/newQuote`,
        {
          bookId: selectedBook._id,
          bookQuote: quoteText,
          bookPageNumber: quotePage || null,
        },
        { withCredentials: true }
      );
      toast.success("Quote əlavə olundu!");
      setQuoteText("");
      setQuotePage("");
      setSelectedBook(null);
      router.push('/quotes')
    } catch (err) {
      console.log(err);
      toast.error(
        "Xəta baş verdi: " + (err.response?.data?.error || err.message)
      );
    }
  };

  const handleCancel = () => {
    setQuoteText("");
    setQuotePage("");
    setSelectedBook(null);
  };

  if (loading) return <p>Loading...</p>;

  return (
    <section className={styles.addNewQuote}>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        closeOnClick
        pauseOnHover
        draggable
        theme="light"
      />
      <div className={styles.addNewQuoteContainer}>
        <div className={styles.addNewQuoteText}>
          <h1>Add New Quote</h1>
          <p>Choose a book from your library and share a quote from it.</p>
        </div>
        <div className={styles.addNewQuoteCard}>
          <div className={styles.bookInYourLibrary}>
            <div className={styles.cardsText}>
              <h4>Choose a Book</h4>
              <span>{books.length} books</span>
            </div>
            <div className={styles.bookCards}>
              {books.map((book) => (
                <div
                  key={book._id}
                  className={`${styles.bookCard} ${
                    selectedBook?._id === book._id ? styles.selected : ""
                  }`}
                  onClick={() => handleSelectBook(book)}
                >
                  <div className={styles.cardImg}>
                    <img src={`${process.env.NEXT_PUBLIC_API_URL}${book.bookCover}`} alt="book cover" />
                  </div>
                  <h6>{book.bookTitle}</h6>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.quoteBox}>
            <div className={styles.quoteText}>
              <h4>Quote text</h4>
              <span><FaQuoteLeft /></span>
            </div>
            <textarea
              value={quoteText}
              onChange={(e) => setQuoteText(e.target.value)}
              placeholder="Enter your quote"
            />
          </div>

          <div className={styles.quoteDetails}>
            <div className={styles.quotePage}>
              <h4>Quote Page</h4>
              <input
                type="text"
                value={quotePage}
                onChange={(e) => setQuotePage(e.target.value)}
                placeholder="For example, 245"
              />
            </div>
          </div>

          <div className={styles.shareBtns}>
            <button className={styles.cancel} onClick={handleCancel}>
              <span>
                <FaBackspace />
              </span>{" "}
              Cancel
            </button>
            <button className={styles.share} onClick={handleShareQuote}>
              <span>
                <FaShare />
              </span>{" "}
              Share
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}