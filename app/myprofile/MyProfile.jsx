"use client";
import { useEffect, useState } from "react";
import styles from "./MyProfile.module.scss";
// import defaultImg from "";

export default function MyProfile() {
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [image, setImage] = useState("");
  const [birthDay, setBirthDay] = useState("");

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      setUserName(user.name);
      setEmail(user.email);
      setImage(user.avatar);
      const date = new Date(user.birthday);
      const formattedBirthday = `${date
        .getDate()
        .toString()
        .padStart(2, "0")}-${(date.getMonth() + 1)
        .toString()
        .padStart(2, "0")}-${date.getFullYear()}`;

      setBirthDay(formattedBirthday);
    }
  }, []);
  function maskEmail(email) {
    if (!email) {
      return "";
    }
    const [name, domain] = email.split("@");
    if (name.length <= 2) {
      return name[0] + "*@" + domain;
    }
    const firstChar = name[0] + name[1];
    const lastChar = name[name.length - 1];
    const masked = "*".repeat(name.length - 2);
    return `${firstChar}${masked}${lastChar}@${domain}`;
  }

  function handleLogout() {
    localStorage.removeItem("user");
    window.location.href = "/auth/signin";
  }

  return (
    <main className={styles.myProfile}>
      <div className={styles.myProfileContainer}>
        <div className={styles.myProfileCard}>
          <div className={styles.myProfileCardHeader}>
            <div className={styles.cardImg}>
              {image ? (
                <img src={image} alt="Profile avatar" />
              ) : (
                <img
                  src="/images/default-avatar-icon-of-social-media-user-vector.jpg"
                  alt="Default avatar"
                />
              )}
            </div>

            <div className={styles.profileCardTitle}>
              <h3>{userName}</h3>
              <span>@{userName}</span>
            </div>
          </div>

          <div className={styles.profileInfo}>
            <div className={styles.infoRow}>
              <span>Your birthday</span>
              <span>{birthDay}</span>
            </div>

            <div className={styles.infoRow}>
              <span>Username</span>
              <span>{userName}</span>
            </div>

            <div className={styles.infoRow}>
              <span>Email</span>
              <span>{maskEmail(email)}</span>
            </div>
          </div>

          <div className={styles.profileActions}>
            <button className={styles.editBtn}>Edit Profile</button>
            <button className={styles.logoutBtn} onClick={handleLogout}>
              Log Out
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
