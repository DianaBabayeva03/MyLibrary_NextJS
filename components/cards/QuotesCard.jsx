"use client";

import styles from "./QuotesCard.module.scss";
import { FaHeart, FaShareAlt } from "react-icons/fa";
import { FaDeleteLeft } from "react-icons/fa6";
import { IoShareSocialOutline } from "react-icons/io5";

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
  showAvatar = true,
  hideWish = false,
  onShare,
}) {
  const handleDelete = () => {
    onDelete(quoteId);
  };

  // const imgSrc = (src) => {
  //   if (!src) return null;
  //   if (src.startsWith("http") || src.startsWith("blob:")) return src;
  //   return `${process.env.NEXT_PUBLIC_API_URL}${src}`;
  // };

  const imgSrc = (src) => {
    if (!src) return null;

    if (
      src.startsWith("https://") ||
      src.startsWith("http://") ||
      src.startsWith("blob:")
    ) {
      return src;
    }

    return `${process.env.NEXT_PUBLIC_API_URL}${src}`;
  };
  return (
    <div className={styles.quotesCard}>
      <div className={styles.bookInformation}>
        <div className={styles.bookImg}>
          <img src={imgSrc(bookCover)} alt={bookTitle} />
        </div>
        <div className={styles.bookHeading}>
          <h5>{bookTitle}</h5>
          <span>{bookAuthor}</span>
        </div>
      </div>

      <div className={styles.bookQuote}>
        <p>{quoteText}</p>
        {pageNumber && (
          <span className={styles.pageNumber}>Page: {pageNumber}</span>
        )}
      </div>

      <div className={styles.line}></div>

      <div className={styles.userInfo}>
        <div className={styles.userHeading}>
          {showAvatar && avatar && (
            <img
              src={imgSrc(avatar)}
              alt={userName}
              className={styles.avatar}
            />
          )}
          <h6>@{userName}</h6>
        </div>
        <div className={styles.bookActions}>
          <button onClick={handleDelete} title="Sil">
            <FaDeleteLeft />
          </button>

          {/* {!hideWish && (
            <button title="Bəyən">
              <FaHeart />
            </button>
          )} */}

          {onShare ? (
            <button onClick={onShare} title="Paylaş">
              <IoShareSocialOutline />
            </button>
          ) : (
            <button title="Paylaş">
              <FaShareAlt />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
