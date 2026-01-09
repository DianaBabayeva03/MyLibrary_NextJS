// "use client";

// import { useState } from "react";
// import styles from "./SignIn.module.scss";
// import { useRouter } from "next/navigation";
// import { FaRegUser } from "react-icons/fa6";
// import { FaLock } from "react-icons/fa";
// import axios from "axios";

// export default function SignIn() {
//   const [name, setName] = useState("");
//   const [password, setPassword] = useState("");
//   const [loading, setLoading] = useState(false);

//   const router = useRouter();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       const res = await axios.get("https://6944f41f7dd335f4c361c9c3.mockapi.io/users");
//       const users = res.data;

//       const user = users.find(
//         (u) => (u.username === name || u.email === name) && u.password === password
//       );

//       if (user) {
//         localStorage.setItem("user", JSON.stringify(user));
//         alert(`Salam, ${user.username || user.email}!`);
//         router.push("/dashboard");
//       } else {
//         alert("İstifadəçi adı və ya şifrə səhvdir!");
//       }
//     } catch (error) {
//       console.error(error);
//       alert("Xəta baş verdi, bir daha yoxlayın plss.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className={styles.signIn}>
//       <div className={styles.signInContainer}>
//         <div className={styles.signInContent}>
//           <h1>Daxil Ol</h1>
//           <p>Hesabınıza daxil olmaq üçün məlumatları daxil edin</p>
//           <form onSubmit={handleSubmit}>
//             <label htmlFor="name">Email və ya istifadəçi adı</label>
//             <div className={styles.inputGroup}>
//               <FaRegUser className={styles.icon} />
//               <input
//                 type="text"
//                 id="name"
//                 name="name"
//                 placeholder="E-poçtunuzu daxil edin"
//                 value={name}
//                 onChange={(e) => setName(e.target.value)}
//               />
//             </div>

//             <label htmlFor="password">Şifrə</label>
//             <div className={styles.inputGroup}>
//               <FaLock className={styles.icon} />
//               <input
//                 type="password"
//                 id="password"
//                 name="password"
//                 placeholder="Password daxil edin"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//               />
//             </div>

//             <div className={styles.forgotPassword}>Şifrəni unutmusunuz?</div>

//             <button className={styles.signInBtn} type="submit" disabled={loading}>
//               {loading ? "Giriş olunur..." : "Daxil Ol"}
//             </button>
//           </form>

//           <div className={styles.signUp}>
//             <h6>Hesabınız yoxdur?</h6>{" "}
//             <span onClick={() => router.push("/auth/signup")}>
//               Qeydiyyatdan keçin.
//             </span>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import styles from "./SignIn.module.scss";
import { FaRegUser } from "react-icons/fa6";
import { FaLock } from "react-icons/fa";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data } = await axios.post(
        "http://localhost:5000/readora/users/login",
        { email, password },
        { withCredentials: true } // JWT cookie üçün
      );

      // User məlumatını localStorage-ə yaz
      localStorage.setItem("user", JSON.stringify(data));

      alert(`Salam, ${data.name}!`);
      router.push("/dashboard"); // uğurlu login → dashboard
    } catch (error) {
      console.error(error.response?.data || error.message);
      alert(error.response?.data?.message || "Login zamanı xəta baş verdi");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.signIn}>
      <div className={styles.signInContainer}>
        <div className={styles.signInContent}>
          <h1>Daxil Ol</h1>
          <p>Hesabınıza daxil olmaq üçün məlumatları daxil edin</p>
          <form onSubmit={handleSubmit}>
            <label htmlFor="email">Email</label>
            <div className={styles.inputGroup}>
              <FaRegUser className={styles.icon} />
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="E-poçtunuzu daxil edin"
              />
            </div>

            <label htmlFor="password">Şifrə</label>
            <div className={styles.inputGroup}>
              <FaLock className={styles.icon} />
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Şifrəni daxil edin"
              />
            </div>

            <button className={styles.signInBtn} type="submit" disabled={loading}>
              {loading ? "Giriş olunur..." : "Daxil Ol"}
            </button>
          </form>

          <div className={styles.signUp}>
            <h6>Hesabınız yoxdur?</h6>{" "}
            <span onClick={() => router.push("/auth/signup")}>
              Qeydiyyatdan keçin.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
