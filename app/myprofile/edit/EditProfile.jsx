"use client";
import { useEffect, useState, useRef } from "react";
import styles from "./EditProfile.module.scss";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { FaCamera } from "react-icons/fa";
import { FiUpload } from "react-icons/fi";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";


export default function EditProfile() {
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [image, setImage] = useState("");
  const [birthDay, setBirthDay] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { setUser } = useAuth();
  const router = useRouter();
  const fileInputRef = useRef(null);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      setUserName(user.name || "");
      setEmail(user.email || "");
      setImage(user.avatar || "");

      if (user.birthday) {
        const dateStr = user.birthday.split("T")[0];
        setBirthDay(dateStr);
      }
    }
  }, []);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setImage(URL.createObjectURL(file));
    }
  };

  const handleSaveChanges = async () => {
    try {
      const formData = new FormData();

      formData.append("name", userName);
      formData.append("email", email);
      formData.append("birthday", birthDay);

      if (selectedFile) {
        formData.append("avatar", selectedFile);
      }

      const profileRes = await axios.put(
        `${process.env.NEXT_PUBLIC_API_URL}/readora/users/updateProfile`,
        formData,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setUser(profileRes.data.user);
      localStorage.setItem("user", JSON.stringify(profileRes.data.user));

      if (newPassword && currentPassword) {
        if (newPassword !== confirmPassword) {
          toast.error("Yeni şifrələr uyğun gəlmir!");
          return;
        }

        await axios.post(
          `${process.env.NEXT_PUBLIC_API_URL}/readora/users/updatePassword`,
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

      {/* Tək gizli input, ref ilə idarə olunur */}
      <input
        type="file"
        ref={fileInputRef}
        hidden
        accept="image/*"
        onChange={handleFileChange}
      />

      <div className={styles.editProfileContainer}>
        <div className={styles.editProfileHeader}>
          <h1>Edit Profile</h1>
          <p>Edit your personal information and security settings here.</p>
        </div>

        <div className={styles.card}>
          {/* Avatar */}
          <div className={styles.profilePicture}>
            <div className={styles.avatar}>
              <img
                src={
                  image
                    ? image.startsWith("http") || image.startsWith("blob:")
                      ? image 
                      : `${process.env.NEXT_PUBLIC_API_URL}${image}`
                    : "/images/default-avatar-icon-of-social-media-user-vector.jpg"
                }
                alt="Profile avatar"
                onError={(e) => {
                  e.target.src =
                    "/images/default-avatar-icon-of-social-media-user-vector.jpg";
                }}
              />
              <span
                className={styles.camera}
                onClick={() => fileInputRef.current.click()} // 🔥
              >
                <FaCamera />
              </span>
            </div>
            <div className={styles.avatarText}>
              <h4>Profile Picture</h4>
              <p>Click the camera icon to change your profile picture or upload a new image</p>
              <button onClick={() => fileInputRef.current.click()}> {/* 🔥 */}
                <FiUpload />
                Upload Image
              </button>
            </div>
          </div>

          {/* Personal Information */}
          <div className={styles.section}>
            <h3>Personal Information</h3>
            <div className={styles.grid}>
              <div className={styles.inputGroup}>
                <label>Username (Nickname)</label>
                <input type="text" value={userName} onChange={e => setUserName(e.target.value)} />
              </div>

              <div className={styles.inputGroup}>
                <label>Birth Date</label>
                <input type="date" value={birthDay} onChange={e => setBirthDay(e.target.value)} />
              </div>
            </div>

            <div className={styles.inputGroup}>
              <label>Email Address</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} />
            </div>
          </div>

          {/* Şifrə */}
          {/* <div className={styles.section}>
            <h3>Reset Password</h3>
            <div className={styles.inputGroup}>
              <label>Current Password</label>
              <input  type="password" value={currentPassword} onChange={e => setCurrentPassword(e.target.value)} placeholder="********" />
            </div>

            <div className={styles.grid}>
              <div className={styles.inputGroup}>
                <label>New Password</label>
                <input type="password" value={newPassword} onChange={e => setNewPassword(e.target.value)} placeholder="Min 8 characters" />
              </div>

              <div className={styles.inputGroup}>
                <label>Confirm New Password</label>
                <input type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} placeholder="Enter again" />
              </div>
            </div>
          </div> */}
<div className={styles.section}>
  <h3>Reset Password</h3>

  {/* Current Password */}
  <div className={styles.inputGroup} style={{ position: "relative" }}>
    <label>Current Password</label>
    <input
      type={showCurrentPassword ? "text" : "password"}
      value={currentPassword}
      onChange={e => setCurrentPassword(e.target.value)}
      placeholder="********"
    />
    <span
      style={{
        position: "absolute",
        right: "10px",
        top: "70%",
        transform: "translateY(-50%)",
        cursor: "pointer",
      }}
      onClick={() => setShowCurrentPassword(!showCurrentPassword)}
    >
      {showCurrentPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
    </span>
  </div>

  <div className={styles.grid}>
    {/* New Password */}
    <div className={styles.inputGroup} style={{ position: "relative" }}>
      <label>New Password</label>
      <input
        type={showNewPassword ? "text" : "password"}
        value={newPassword}
        onChange={e => setNewPassword(e.target.value)}
        placeholder="Min 8 characters"
      />
      <span
        style={{
          position: "absolute",
          right: "10px",
          top: "70%",
          transform: "translateY(-50%)",
          cursor: "pointer",
        }}
        onClick={() => setShowNewPassword(!showNewPassword)}
      >
        {showNewPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
      </span>
    </div>

    {/* Confirm New Password */}
    <div className={styles.inputGroup} style={{ position: "relative" }}>
      <label>Confirm New Password</label>
      <input
        type={showConfirmPassword ? "text" : "password"}
        value={confirmPassword}
        onChange={e => setConfirmPassword(e.target.value)}
        placeholder="Enter again"
      />
      <span
        style={{
          position: "absolute",
          right: "10px",
          top: "70%",
          transform: "translateY(-50%)",
          cursor: "pointer",
        }}
        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
      >
        {showConfirmPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
      </span>
    </div>
  </div>
</div>
          <div className={styles.actions}>
            <button className={styles.cancel} onClick={() => router.back()}>Cancel</button>
            <button className={styles.save} onClick={handleSaveChanges}>Save Changes</button>
          </div>
        </div>
      </div>
    </section>
  );
}