"use client";
import styles from "./Footer.module.scss"

export default function Footer() {
    return(
        <footer className={styles.readoraFooter}>
            <div className={styles.footerContainer}>
                <div className={styles.footerNav}>
                    <ul>
                        <li>Haqqımızda</li>
                        <li>Gizlilik</li>
                        <li>Suallar</li>
                        <li>Əlaqə</li>
                    </ul>
                </div>
                <div className={styles.footerInfo}>
                    <p>butun huquqlar qorunur Readora</p>
                </div>
            </div>
        </footer>
    )
}