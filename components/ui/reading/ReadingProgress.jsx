import styles from "./ReadingProgress.module.scss";

export default function ReadingProgress() {
  return (
    <div className={styles.progress}>
      <h4>Oxuma Tərəqqisi</h4>
      <p>Səhifə 210 / 320</p>
      <input type="range" value={65} />
    </div>
  );
}
