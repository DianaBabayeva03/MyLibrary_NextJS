"use client";
import { useRouter } from "next/navigation";
import styles from "./Footer.module.scss"

export default function Footer() {
    const router = useRouter();
    return(
        <footer className={styles.readoraFooter}>
            <div className={styles.footerContainer}>
                <div className={styles.footerNav}>
                    <ul>
                        <li onClick={() => router.push('/about')}>Haqqımızda</li>
                        <li onClick={() => router.push('/privacypolicy')}>Gizlilik</li>
                        <li onClick={() => router.push('/faq')}>Suallar</li>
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