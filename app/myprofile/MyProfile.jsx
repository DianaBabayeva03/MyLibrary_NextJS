"use client";
import styles from './MyProfile.module.scss'

export default function MyProfile() {
    return(
        <>
        <main className={styles.myProfile}>
            <div className={styles.myProfileContainer}>
                <div className={styles.myProfileCard}>
                    <div className={styles.cardImg}>
                        <img src="" alt="" />
                    </div>
                    <div className={styles.profileCardTitle}>
                        <h5></h5>
                    </div>

                </div>
            </div>
        </main>
        </>
    )
}