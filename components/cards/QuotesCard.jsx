"use client";

import styles from './QuotesCard.module.scss';
import { FaHeart, FaShareAlt } from 'react-icons/fa';
import { FaDeleteLeft } from 'react-icons/fa6';

export default function QuotesCard({
  quoteId,
  quoteText,
  bookTitle,
  bookCover,
  bookAuthor,
  pageNumber,
  userName,
  avatar,
  onDelete,
}) {

  const handleDelete = () => {
    if (confirm("Bu quote-u silmək istədiyinizə əminsiniz?")) {
      onDelete(quoteId);
    }
  };
  return (
    <div className={styles.quotesCard}>
      <div className={styles.bookInformation}>
        <div className={styles.bookImg}>
          <img src={`${process.env.NEXT_PUBLIC_API_URL}${bookCover}`} alt={bookTitle} />
        </div>
        <div className={styles.bookHeading}>
          <h5>{bookTitle}</h5>
          <span>{bookAuthor}</span>
        </div>
      </div>

      {/* Sitat */}
      <div className={styles.bookQuote}>
        <p>{quoteText}</p>
        {pageNumber && <span className={styles.pageNumber}>Page: {pageNumber}</span>}
      </div>

      <div className={styles.line}></div>

      {/* İstifadəçi məlumatı və actions */}
      <div className={styles.userInfo}>
        <div className={styles.userHeading}>
          <img
            src={`${avatar}`}
            alt={userName}
          />
          <h6>@{userName}</h6>
        </div>
        <div className={styles.bookActions}>
          <button onClick={handleDelete}>
            <FaDeleteLeft />
          </button>
          <button>
            <FaHeart />
          </button>
          <button>
            <FaShareAlt />
          </button>
        </div>
      </div>
    </div>
  );
}