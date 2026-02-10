"use client";
import { useState } from "react";
import styles from "./BookDetails.module.scss";

export default function BookPage() {

  const [book, setBook] = useState([]);

  return (
    <div className={styles.booksDetailBox}>
      <div className={styles.detailRoute}>
        <h5><span>My Library /</span> BookName(DB-den gelir)</h5>
      </div>
      <div className={styles.bookDetail}>
        <div className={styles.bookDetailContainer}>
          <div className={styles.bookDetailLeftSide}>
            <div className={styles.bookDetailsCover}>
              <img src="" alt="book cover" />
            </div>
            <div className={styles.statusRead}>
              <span>Want to Read</span>
              <span>Reading</span>
              <span>Read</span>
            </div>
            {/* reading progress uchun ayri bir component istifade et */}
            <div className={styles.readingProgress}>
              <h6>Reading Progress</h6>
              <input type="range" name="" id="" />
              <span>Page 210 of 320</span>
            </div>
            {/* star uchun ayri component var onu istifade et */}
            <div className={styles.bookRating}>
              <h6>Your Rating</h6>
              <span>ulduz</span>
            </div>
            <div className={styles.bookCRUD}>
              <button className={styles.updateBtn}><span></span> Update Progress</button>
              {/* <button className={styles.favoriteBtn}><span></span> Add to Favorites</button> */}
              <button className={styles.removeBtn}><span></span> Remove from Library</button>
            </div>
          </div>
          <div className={styles.bookDetailRightSide}>
            <div className={styles.bookTitle}>
              <h1>Book Name</h1>
              <h4>Author Name</h4>
              <div className={styles.genres}>
                <span></span>
              </div>
            </div>
            <div className={styles.notes}>
              <h3>Your Notes</h3>
              <div className={styles.arrow}>
              </div>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut quia eligendi sunt saepe delectus quo!</p>

            </div>
            <div className={styles.details}>
              <h3>Details</h3>
              <div className={styles.arrow}></div>
              <div className={styles.detail}><h6>Publisher</h6> <span></span></div>
              <div className={styles.detail}><h6>Publication Date</h6> <span></span></div>
              <div className={styles.detail}><h6>Page Count</h6> <span></span></div>
              <div className={styles.detail}><h6>ISBN</h6> <span></span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}