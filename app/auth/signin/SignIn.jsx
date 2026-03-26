"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import styles from "./SignIn.module.scss";
import { FaRegUser } from "react-icons/fa6";
import { FaLock } from "react-icons/fa";
import { useAuth } from "@/context/AuthContext";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const {setUser} = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data } = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/readora/users/login`,
        { email, password},
        { withCredentials: true } // JWT cookie üçün
      );
      
      localStorage.setItem("user", JSON.stringify(data));
      setUser(data);

      alert(`Salam, ${data.name}!`);
      console.log(process.env.NEXT_PUBLIC_API_URL);
      router.push("/dashboard");
      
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
          <h1>Login</h1>
          <p>Enter your details to log in to your account.</p>
          <form onSubmit={handleSubmit}>
            <label htmlFor="email">Email</label>
            <div className={styles.inputGroup}>
              <FaRegUser className={styles.icon} />
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your e-mail"
              />
            </div>

            <label htmlFor="password">Password</label>
            {/* <div className={styles.inputGroup}>
              <FaLock className={styles.icon} />
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
              />
            </div> */}
<div className={styles.inputGroup} style={{ position: "relative" }}>
  <FaLock className={styles.icon} />
  <input
    type={showPassword ? "text" : "password"}
    id="password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    placeholder="Enter your password"
  />
  <span
    onClick={() => setShowPassword(!showPassword)}
    style={{
      position: "absolute",
      right: "10px",
      top: "50%",
      transform: "translateY(-50%)",
      cursor: "pointer",
      color: "white",
    }}
  >
    {showPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
  </span>
</div>
            <button className={styles.signInBtn} type="submit" disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <div className={styles.signUp}>
            <h6>Don't have an account?</h6>{" "}
            <span onClick={() => router.push("/auth/signup")}>
              Register.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
