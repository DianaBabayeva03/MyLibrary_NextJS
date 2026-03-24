"use client";
import { LuImagePlus } from "react-icons/lu";
import styles from "./AddNewBook.module.scss";
import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";

export default function AddNewBook() {
  const router = useRouter();
  const [preview, setPreview] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [formData, setFormData] = useState({
    bookTitle: "",
    bookAuthor: "",
    bookGenre: "",
    bookYear: "",
    isbnCode: "",
    notes: "",
    bookStatus: "",
    bookPageCount: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setSelectedFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = new FormData();

      Object.keys(formData).forEach((key) => {
        payload.append(key, formData[key]);
      });

      if (selectedFile) {
        payload.append("bookCover", selectedFile);
      }

      await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/readora/books/newBook`, payload, {
        headers: { "Content-Type": "multipart/form-data" },
        withCredentials: true,
      });
      
      toast.success("Kitab uğurla əlavə edildi!");
      router.push("/library");
    } catch (err) {
      console.log(err.response?.data || err.message);
      toast.error("Kitab əlavə edərkən xəta baş verdi");
    }
  };

  return (
    <section className={styles.addNewBook}>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        closeOnClick
        pauseOnHover
        draggable
        theme="light"
      />
      <div className={styles.addNewBookContainer}>
        <div className={styles.addNewBookText}>
          <h1>Add New Book</h1>
          <p>Fill in the details below to add a new book to your personal collection.</p>
        </div>

        <div className={styles.addNewBookCard}>
          <form id="addBookForm" onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.left}>
              <div className={styles.formGroup}>
                <label>Book Title <span>*</span></label>
                <input name="bookTitle" onChange={handleChange} type="text" placeholder="e.g. The Great Gatsby" />
              </div>

              <div className={styles.formGroup}>
                <label>Author <span>*</span></label>
                <input name="bookAuthor" onChange={handleChange} type="text" placeholder="e.g. F. Scott Fitzgerald" />
              </div>

              <div className={styles.row}>
                <div className={styles.formGroup}>
                  <label>Genre</label>
                  <select name="bookGenre" onChange={handleChange} value={formData.bookGenre}>
                    <option value="">Select Genre</option>
                    <option value="autobiography">Autobiography</option>
                    <option value="classic">Classic</option>
                    <option value="detective">Detective / Mystery</option>
                    <option value="drama">Drama</option>
                    <option value="fantasy">Fantasy</option>
                    <option value="historical">Historical</option>
                    <option value="horror">Horror</option>
                    <option value="novel">Novel</option>
                    <option value="psychology">Psychology</option>
                    <option value="psychological_thriller">Psychological Thriller</option>
                    <option value="romance">Romance</option>
                    <option value="science_fiction">Science Fiction</option>
                    <option value="self_help">Self-Help</option>
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label>Year</label>
                  <input name="bookYear" onChange={handleChange} type="number" placeholder="2024" />
                </div>
              </div>

              <div className={styles.formGroup}>
                <label>ISBN Code</label>
                <input name="isbnCode" onChange={handleChange} type="text" placeholder="978-0-00-000000-0" />
              </div>

              <div className={styles.row}>
                <div className={styles.formGroup}>
                  <label>Rating</label>
                  <select name="bookRating" value={formData.bookRating} onChange={handleChange}>
                    <option value={0}>0</option>
                    <option value={1}>1</option>
                    <option value={2}>2</option>
                    <option value={3}>3</option>
                    <option value={4}>4</option>
                    <option value={5}>5</option>
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label>Status</label>
                  <select name="bookStatus" value={formData.bookStatus} onChange={handleChange}>
                    <option value="">Select book status</option>
                    <option value="willRead">Will Read</option>
                    <option value="read">Read</option>
                    <option value="reading">Reading</option>
                    <option value="abandoned">Abandoned</option>
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label>Page Count</label>
                  <input name="bookPageCount" onChange={handleChange} type="number" placeholder="page count" />
                </div>
              </div>

              <div className={styles.formGroup}>
                <label>Synopsis / Notes</label>
                <textarea name="notes" onChange={handleChange} placeholder="Write a brief summary or personal notes about this book..." />
              </div>
            </div>

            <div className={styles.right}>
              <label>Book Cover</label>
              <div className={styles.uploadBox}>
                <input
                  type="file"
                  id="cover"
                  name="bookCover"
                  hidden
                  accept="image/png, image/jpeg, image/webp"
                  onChange={handleImageChange}
                />
                {preview ? (
                  <img src={preview} alt="preview" />
                ) : (
                  <>
                    <div className={styles.icon}><LuImagePlus /></div>
                    <p>Upload Cover Image</p>
                    <span>Drag & drop your image here, or click to browse</span>
                    <label htmlFor="cover" className={styles.browseBtn}>
                      <span>Browse Files</span>
                    </label>
                    <p>Supported formats: JPG, PNG, WEBP</p>
                  </>
                )}
              </div>
            </div>
          </form>

          <div className={styles.buttons}>
            <button type="reset" className={styles.cancel}>Cancel</button>
            <button type="submit" form="addBookForm" className={styles.save}>Save Book</button>
          </div>
        </div>
      </div>
    </section>
  );
}