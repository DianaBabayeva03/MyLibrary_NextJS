"use client";
import { PiBookFill } from "react-icons/pi";
import styles from "./ReadingProgressModal.module.scss";
import { useMemo } from "react";
import { VscWand } from "react-icons/vsc";

export default function ReadingProgressModal({
  book,
  readingPage,
  setReadingPage,
  onClose,
  onSave,
}) {
  const progress = useMemo(() => {
    return ((readingPage / book.bookPageCount) * 100).toFixed(1);
  }, [readingPage, book.bookPageCount]);
  const calculateFinishDays = (pagesRead, days, totalPages, currentPage) => {
    const dailyAverage = pagesRead / days;

    const remainingPages = totalPages - currentPage;

    if (dailyAverage === 0) return null;

    const daysToFinish = Math.ceil(remainingPages / dailyAverage);

    return daysToFinish;
  };
  const pagesLast3Days = 45;
  const days = 3;

  const finishDays = calculateFinishDays(
    pagesLast3Days,
    days,
    book.bookPageCount,
    readingPage,
  );

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <div className={styles.headerText}>
            <span>CURRENTLY READING</span>
            <h2>{book.bookTitle}</h2>
            <p>{book.bookAuthor}</p>
          </div>
          <div className={styles.headerIcn}>
            <span>
              <PiBookFill />
            </span>
          </div>
        </div>

        <div className={styles.pageInfo}>
          <p>Current Page</p>
          <div className={styles.pageInfoCount}>
            <h1>{readingPage}</h1>
            <span> / {book.bookPageCount}</span>
          </div>
          <div className={styles.line}></div>
        </div>

        <div className={styles.progress}>
          <p>Overall Progress</p>
          <span>{progress}%</span>
        </div>

        <input
          type="range"
          min="0"
          max={book.bookPageCount}
          value={readingPage}
          onChange={(e) => setReadingPage(Number(e.target.value))}
        />


        <div className={styles.pagesLastDays}>
            <span><VscWand /></span>
            <p>
          {/* Son 3 gündə {pagesLast3Days} səhifə oxumusunuz. Bu templə kitabı{" "}
          {finishDays} günə bitirəcəksiniz. */}
          Every page leaves a trace, shaping the way we see the world and ourselves.
        </p>
        </div>

        <div className={styles.buttons}>
          <button onClick={onClose} className={styles.cancel}>
            Cancel
          </button>

          <button
            className={styles.save}
            onClick={() => {
              onSave(readingPage);
              onClose();
            }}
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
