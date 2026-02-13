"use client";
import styles from "./Footer.module.scss"

export default function Footer() {
    return(
        <footer className={styles.readoraFooter}>
            <div className={styles.footerContainer}>
                <div>
                    <ul>
                        <li>Haqqımızda</li>
                        <li>Gizlilik</li>
                        <li>Suallar</li>
                        <li>Əlaqə</li>
                    </ul>
                </div>
                <div>
                    <p>butun huquqlar qorunur</p>
                </div>
            </div>
        </footer>
    )
}