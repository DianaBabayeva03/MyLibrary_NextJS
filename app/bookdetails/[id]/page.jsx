"use client";
import { useEffect, useState } from "react";
import styles from "./BookDetails.module.scss";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import StarRating from "@/components/ui/rating/StarRating";
import { toast, ToastContainer } from "react-toastify";
import { RiDeleteBin6Fill } from "react-icons/ri";
import { PiNotePencilFill } from "react-icons/pi";
import ReadingProgressModal from "@/components/modals/ReadingProgressModal";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function BookPage() {
  const [book, setBook] = useState(null);
  const [status, setStatus] = useState("");
  const [readingPage, setReadingPage] = useState(0);
  const [showProgressModal, setShowProgressModal] = useState(false); //modal uchun state
  const { id } = useParams();
  const router = useRouter();

  const statuses = ["willRead", "reading", "read"];

  useEffect(() => {
    if (!id) return;
    const fetchBook = async () => {
      try {
        const res = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}/readora/books/getBookDetails/${id}`,
          { 
            withCredentials: true 
          }
        );
        const bookData = res.data.bookdetail;
        setBook(bookData);
        setStatus(bookData.bookStatus || "");
        if (bookData.bookStatus === "read") {
          setReadingPage(bookData.bookPageCount);
        } else {
          setReadingPage(bookData.readingPage || 0);
        }
      } catch (err) {
        console.log(err.response?.data || err.message);
        toast.error("Kitab detailsini gətirərkən xəta baş verdi");
      }
    };
    fetchBook();
  }, [id]);

  const handleStatusChange = async (newStatus) => {
    try {
      setStatus(newStatus);
      if (newStatus === "read") {
        setReadingPage(book.bookPageCount);
        await axios.put(
          `${process.env.NEXT_PUBLIC_API_URL}/readora/books/updateProgress/${book._id}`,
          { 
            readingPage: book.bookPageCount 
          },
          { 
            withCredentials: true 
          }
        );
      }
      await axios.put(
        `${process.env.NEXT_PUBLIC_API_URL}/readora/books/updateStatus/${book._id}`,
        { 
          bookStatus: newStatus 
        },
        { 
          withCredentials: true 
        }
      );
      console.log("status backe gonderildi");
    } catch (err) {
      console.log(err);
      toast.error("statusu update ederken xeta bash verdi");
    }
  };

  const deleteBook  = async (id) => {
    try {
      await axios.delete(`${process.env.NEXT_PUBLIC_API_URL}/readora/books/deleteBook/${id}`, {
        withCredentials: true
      });
      toast.success("Kitab silindi!");
      router.push("/library")
    } catch (err) {
      console.log(err);
      toast.error("Kitabı silərkən xəta baş verdi");
    }
  };

  const isRead = book?.bookStatus === "read";
  const handleProgressChange = async (newPage) => {
    if (book?.bookStatus === "read") return;
    setReadingPage(newPage);
    try {
      await axios.put(
        `${process.env.NEXT_PUBLIC_API_URL}/readora/books/updateProgress/${book._id}`,
        { 
          readingPage: newPage 
        },
        { 
          withCredentials: true 
        }
      );
    } catch (err) {
      console.log(err);
      toast.error("Oxunan səhifəni yeniləyəndə xəta baş verdi");
    }
  };

  if (!book) return <div>Loading...</div>;

  return (
    <ProtectedRoute>
    <div className={styles.booksDetailBox}>
      <div className={styles.detailRoute}>
        <h5>
          <span onClick={() => router.push("/library")}>My Library /</span> {book.bookTitle}
        </h5>
      </div>
      <ToastContainer 
        position="top-right" 
        autoClose={3000} 
        hideProgressBar={false} 
        closeOnClick 
        pauseOnHover 
        draggable 
        theme="light" 
      />
      <div className={styles.bookDetail}>
        <div className={styles.bookDetailContainer}>
          <div className={styles.bookDetailLeftSide}>
            <div className={styles.bookDetailsCover}>
              {book.bookCover && <img 
      src={book.bookCover.startsWith("http") 
            ? book.bookCover 
            : `${process.env.NEXT_PUBLIC_API_URL}${book.bookCover}`} 
      alt={book.bookTitle} 
    />}
            </div>
            {/* static olmayan statusbar */}
            <div className={styles.statusRead}>
              {statuses.map((s) => (
                <span
                  key={s}
                  className={status === s ? styles.active : ""}
                  onClick={() => handleStatusChange(s)}
                >
                  {s}
                </span>
              ))}
            </div>
            {/* reading progress bar */}
            <div className={styles.readingProgress}>
              <h6>Reading Progress</h6>
              <input
                type="range"
                min="0"
                max={book.bookPageCount}
                value={readingPage}
                onChange={(e) => handleProgressChange(Number(e.target.value))}
                disabled={isRead}
              />
              <span>
                Page {readingPage} of {book.bookPageCount}
              </span>
            </div>
            {/* star rating bar */}
            <div className={styles.bookRating}>
              <h6>Your Rating</h6>
              <StarRating rating={book?.bookRating || 0} />
            </div>
            <div className={styles.bookCRUD}>
              {/* <button className={styles.updateBtn}>
                <span><PiNotePencilFill /></span> Update Progress
              </button> */}
              <button
                className={styles.updateBtn}
                onClick={() => setShowProgressModal(true)}
              >
                <span><PiNotePencilFill /></span> Update Progress
              </button>

              <button onClick={() => deleteBook(book._id)} className={styles.removeBtn}>
                <span><RiDeleteBin6Fill /></span> Remove from Library
              </button>
            </div>
          </div>
          <div className={styles.bookDetailRightSide}>
            <div className={styles.bookTitle}>
              <h1>{book.bookTitle || "Information not available"}</h1>
              <h4>{book.bookAuthor || "Information not available"}</h4>
              <div className={styles.genres}>
                <span>{book.bookGenre || "Information not available"}</span>
              </div>
            </div>
            <div className={styles.notes}>
              <h3>Your Notes</h3>
              <div className={styles.arrow}></div>
              <p>{book.notes || "Information not available"}</p>
            </div>
            <div className={styles.details}>
              <h3>Details</h3>
              <div className={styles.arrow}></div>
              {/* <div className={styles.detail}>
                <h6>Publisher</h6>
                <span>{book.bookPublisher || "Information not available"}</span>
              </div> */}
              <div className={styles.detail}>
                <h6>Publication Date</h6>
                <span>{book.bookYear || "Information not available"}</span>
              </div>
              <div className={styles.detail}>
                <h6>Page Count</h6>
                <span>{book.bookPageCount || "Information not available"}</span>
              </div>
              <div className={styles.detail}>
                <h6>ISBN</h6>
                <span>{book.isbnCode || "Information not available"}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {showProgressModal && (
        <ReadingProgressModal
          book={book}
          readingPage={readingPage}
          setReadingPage={setReadingPage}
          onClose={() => setShowProgressModal(false)}
          onSave={handleProgressChange}
        />
      )}
    </div>
    </ProtectedRoute>
  );
}