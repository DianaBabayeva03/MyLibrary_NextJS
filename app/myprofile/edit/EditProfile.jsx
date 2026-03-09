// "use client";
// import { useEffect, useState } from "react";
// import styles from "./EditProfile.module.scss";
// import { useRouter } from "next/navigation";
// import { useAuth } from "@/context/AuthContext";

// export default function EditProfile() {
//     const [userName, setUserName] = useState("");
//     const [email, setEmail] = useState("");
//     const [image, setImage] = useState("");
//     const [birthDay, setBirthDay] = useState("");
//     const [currentPassword, setCurrentPassword] = useState("");
//     const [newPassword, setNewPassword] = useState("");
//     const [confirmPassword, setConfirmPassword] = useState("");
//     const {setUser} = useAuth();
//     const router = useRouter();

//     useEffect(() => {
//         const user = JSON.parse(localStorage.getItem("user"));
//         if(user) {
//             setUserName(user.name || "");
//             setEmail(user.email || "");
//             setImage(user.avatar || "");

//             if (user.birthday) { // birthday yoxsa boş saxla
//                 const date = new Date(user.birthday);
//                 if (!isNaN(date)) {
//                     const year = date.getFullYear();
//                     const month = String(date.getMonth() + 1).padStart(2, "0");
//                     const day = String(date.getDate()).padStart(2, "0");
//                     setBirthDay(`${year}-${month}-${day}`);
//                 }
//             }
//         }
//     }, [])

//     return (
//         <section className={styles.editProfile}>
//             <div className={styles.editProfileContainer}>
//                 <div className={styles.editProfileHeader}>
//                 <h1>Profil Redaktəsi</h1>
//                 <p>
//                     Şəxsi məlumatlarınızı və təhlükəsizlik parametrlərinizi buradan
//                     idarə edin.
//                 </p>
//                 </div>

//                 <div className={styles.card}>
//                 <div className={styles.profilePicture}>
//                     <div className={styles.avatar}>
//                     <img src={image || "https://upload.wikimedia.org/wikipedia/commons/7/7c/Profile_avatar_placeholder_large.png?_=20150327203541"} alt="profile picture" />
//                     <span className={styles.camera}>📷</span>
//                     </div>

//                     <div className={styles.avatarText}>
//                     <h4>Profil Şəkli</h4>
//                     <p>
//                         Şəkli dəyişmək üçün kameraya klikləyin və ya yeni şəkil yükləyin
//                     </p>
//                     <button>Şəkli Yüklə</button>
//                     </div>
//                 </div>

//                 {/* Personal Info */}
//                 <div className={styles.section}>
//                     <h3>Şəxsi Məlumatlar</h3>

//                     <div className={styles.grid}>
//                     <div className={styles.inputGroup}>
//                         <label>İstifadəçi Adı (Nickname)</label>
//                         <input type="text" placeholder={userName} />
//                     </div>

//                     <div className={styles.inputGroup}>
//                         <label>Dogum tarixi</label>
//                         <input type="date" value={birthDay} onChange={(e) => setBirthDay(e.target.value)} />
//                     </div>
//                     </div>

//                     <div className={styles.inputGroup}>
//                     <label>Email Ünvanı</label>
//                     <input type="email" placeholder={email} />
//                     </div>
//                 </div>

//                 {/* Password */}
//                 <div className={styles.section}>
//                     <h3>Şifrəni Yenilə</h3>

//                     <div className={styles.inputGroup}>
//                     <label>Cari Şifrə</label>
//                     <input type="password" placeholder="********" />
//                     </div>

//                     <div className={styles.grid}>
//                     <div className={styles.inputGroup}>
//                         <label>Yeni Şifrə</label>
//                         <input type="password" placeholder="Min 8 simvol" />
//                     </div>

//                     <div className={styles.inputGroup}>
//                         <label>Yeni Şifrənin Təkrarı</label>
//                         <input type="password" placeholder="Təkrar daxil edin" />
//                     </div>
//                     </div>
//                 </div>

//                 <div className={styles.actions}>
//                     <button className={styles.cancel}>Ləğv Et</button>
//                     <button className={styles.save}>Dəyişiklikləri Yadda Saxla</button>
//                 </div>
//                 </div>
//             </div>
//         </section>
//     );
// }

"use client";
import { useEffect, useState } from "react";
import styles from "./EditProfile.module.scss";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { FaCamera } from "react-icons/fa";
import { FiUpload } from "react-icons/fi";

export default function EditProfile() {
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [image, setImage] = useState("");
  const [birthDay, setBirthDay] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const { setUser } = useAuth();
  const router = useRouter();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      setUserName(user.name || "");
      setEmail(user.email || "");
      setImage(user.avatar || "");

      if (user.birthday) {
        const date = new Date(user.birthday);
        if (!isNaN(date)) {
          const year = date.getFullYear();
          const month = String(date.getMonth() + 1).padStart(2, "0");
          const day = String(date.getDate()).padStart(2, "0");
          setBirthDay(`${year}-${month}-${day}`);
        }
      }
    }
  }, []);

  // 🔹 Düyməyə clickdə işləyəcək funksiya
  const handleSaveChanges = async () => {
    try {
      // 1️⃣ Profil məlumatlarını update et
      const profileRes = await axios.put(
        "http://localhost:5000/readora/users/updateProfile",
        { name: userName, email, birthday: birthDay, avatar: image },
        { withCredentials: true }
      );

      setUser(profileRes.data.user); // local state və context update
      localStorage.setItem("user", JSON.stringify(profileRes.data.user));

      // 2️⃣ Şifrə doludursa dəyiş
      if (newPassword && currentPassword) {
        if (newPassword !== confirmPassword) {
          toast.error("Yeni şifrələr uyğun gəlmir!");
          return;
        }

        await axios.post(
          "http://localhost:5000/readora/users/updatePassword",
          { currentPassword, newPassword },
          { withCredentials: true }
        );

        toast.success("Şifrə dəyişdirildi!");
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
      }

      toast.success("Profil məlumatları yeniləndi!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Xəta baş verdi!");
    }
  };

  return (
    <section className={styles.editProfile}>
      <ToastContainer position="top-right" autoClose={3000} />
      <div className={styles.editProfileContainer}>
        <div className={styles.editProfileHeader}>
          <h1>Profil Redaktəsi</h1>
          <p>Şəxsi məlumatlarınızı və təhlükəsizlik parametrlərinizi buradan idarə edin.</p>
        </div>

        <div className={styles.card}>
          {/* Avatar */}
          <div className={styles.profilePicture}>
            <div className={styles.avatar}>
              <img src={image || "https://upload.wikimedia.org/wikipedia/commons/7/7c/Profile_avatar_placeholder_large.png"} alt="profile picture" />
              <span className={styles.camera}><FaCamera /></span>
            </div>
            <div className={styles.avatarText}>
              <h4>Profil Şəkli</h4>
              <p>Şəkli dəyişmək üçün kameraya klikləyin və ya yeni şəkil yükləyin</p>
              <button><FiUpload /> Şəkli Yüklə</button>
            </div>
          </div>

          {/* Şəxsi məlumatlar */}
          <div className={styles.section}>
            <h3>Şəxsi Məlumatlar</h3>
            <div className={styles.grid}>
              <div className={styles.inputGroup}>
                <label>İstifadəçi Adı (Nickname)</label>
                <input type="text" value={userName} onChange={e => setUserName(e.target.value)} />
              </div>

              <div className={styles.inputGroup}>
                <label>Doğum tarixi</label>
                <input type="date" value={birthDay} onChange={e => setBirthDay(e.target.value)} />
              </div>
            </div>

            <div className={styles.inputGroup}>
              <label>Email Ünvanı</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} />
            </div>
          </div>

          {/* Şifrə */}
          <div className={styles.section}>
            <h3>Şifrəni Yenilə</h3>
            <div className={styles.inputGroup}>
              <label>Cari Şifrə</label>
              <input type="password" value={currentPassword} onChange={e => setCurrentPassword(e.target.value)} placeholder="********" />
            </div>

            <div className={styles.grid}>
              <div className={styles.inputGroup}>
                <label>Yeni Şifrə</label>
                <input type="password" value={newPassword} onChange={e => setNewPassword(e.target.value)} placeholder="Min 8 simvol" />
              </div>

              <div className={styles.inputGroup}>
                <label>Yeni Şifrənin Təkrarı</label>
                <input type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} placeholder="Təkrar daxil edin" />
              </div>
            </div>
          </div>

          <div className={styles.actions}>
            <button className={styles.cancel} onClick={() => router.back()}>Ləğv Et</button>
            <button className={styles.save} onClick={handleSaveChanges}>Dəyişiklikləri Yadda Saxla</button>
          </div>
        </div>
      </div>
    </section>
  );
}