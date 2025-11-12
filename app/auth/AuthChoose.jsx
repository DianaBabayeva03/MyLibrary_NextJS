"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import styles from "./AuthChoose.module.scss";
import visualBanner from "../../public/images/visual1.jpeg";
import Image from "next/image";
import { LuBook } from "react-icons/lu";

export default function AuthChoose() {
  const [vh, setVh] = useState(0);
  const router = useRouter();

  useEffect(() => {
    setVh(window.innerHeight);
    const handleResize = () => setVh(window.innerHeight);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className={styles.authChoose} style={{ height: `${vh}px` }}>
      <div className={styles.authChooseContainer}>
        <div className={styles.authChooseVisual}>
          {/* <img src={visualBanner} alt="visual photo" /> */}
          <Image
            src="/images/visual1.jpeg"
            alt="Visual Banner"
            className={styles.visualImg}
            width={500}
            height={500}
          />
        </div>
        <div className={styles.authChooseContent}>
          <div className={styles.authChooseHeader}>
            <span>
              <LuBook className={styles.luBook} />
            </span>
            <h1>Readora</h1>
          </div>
          <div className={styles.authChooseMain}>
            <h1>Sizin Şəxsi Kitabxananız Sizi Gözləyir</h1>
            <p>
              Oxuma səyahətinizi təşkil edin. Kataloqlaşdırın, izləyin və yeni
              kitablar kəşf edin - hamısı bir yerdə.
            </p>
            <div className={styles.authChooseMainButtons}>
              <button
                onClick={() => router.push("auth/signup")}
                className={styles.authChooseBtnRegister}
              >
                Qeydiyyatdan Keç
              </button>
              <button
                onClick={() => router.push("auth/signin")}
                className={styles.authChooseBtnLogin}
              >
                Daxil Ol
              </button>
            </div>
          </div>
          <div className={styles.authChooseFooter}>
            <p>© 2025 Readora. Bütün hüquqlar qorunur.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
