import styles from "./BookCard.module.scss";

export default function BookCard() {
  return (
    <div className={styles.card}>
      <img src="/book.png" alt="The Midnight Library" />

      <div className={styles.buttons}>
        <button>Oxuyacam</button>
        <button className={styles.active}>Oxuyuram</button>
        <button>Oxudum</button>
      </div>
    </div>
  );
}
