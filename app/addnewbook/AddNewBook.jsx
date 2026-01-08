// "use client";
// import styles from './AddNewBook.module.scss';

// export default function AddNewBook() {
//     return (
//         <div className={styles.addNewBook}>
//             <div className={styles.addNewBookContainer}>
//                 <div className={styles.addNewBookText}>
//                     <h1>Yeni Kitab Əlavə Et</h1>
//                     <p>Şəxsi kolleksiyanıza yeni kitab əlavə etmək üçün aşağıdakı detalları doldurun.</p>
//                 </div>
//                 <div className={styles.addNewBookForm}>
//                     <form action="">
//                         <div className={styles.formText}>
//                             <label htmlFor=""></label>
//                             <input type="text" name="" id="" />
//                             <label htmlFor=""></label>
//                             <input type="text" name="" id="" />
//                         </div>
//                         <div className={styles.formImg}>
//                             <input type="image" name="" id="" />
//                         </div>
//                     </form>
//                     <div className={styles.btns}>
//                         <button>Cancel</button>
//                         <button>Save Book</button>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     )
// } 

"use client";
import { LuImagePlus } from "react-icons/lu";
import styles from "./AddNewBook.module.scss";
import { useState } from "react";

export default function AddNewBook() {
  const [preview, setPreview] = useState(null);

  return (
    <section className={styles.addNewBook}>
      <div className={styles.addNewBookContainer}>
        <div className={styles.addNewBookText}>
          <h1>Add New Book</h1>
          <p>
            Fill in the details below to add a new book to your personal collection.
          </p>
        </div>

        <div className={styles.addNewBookCard}>
          <form className={styles.form}>

            <div className={styles.left}>
              <div className={styles.formGroup}>
                <label>Book Title <span>*</span></label>
                <input name="title" type="text" placeholder="e.g. The Great Gatsby" />
              </div>

              <div className={styles.formGroup}>
                <label>Author <span>*</span></label>
                <input name="author" type="text" placeholder="e.g. F. Scott Fitzgerald" />
              </div>

              <div className={styles.row}>
                <div className={styles.formGroup}>
                  <label>Genre</label>
                  <select name="genre">
                    <option>Select Genre</option>
                    <option>Classic</option>
                    <option>Drama</option>
                    <option>Psychology</option>
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label>Year</label>
                  <input name="year" type="number" placeholder="2024" />
                </div>
              </div>

              <div className={styles.formGroup}>
                <label>ISBN Code</label>
                <input name="isbn" type="text" placeholder="978-0-00-000000-0" />
              </div>

              <div className={styles.formGroup}>
                <label>Synopsis / Notes</label>
                <textarea name="notes" placeholder="Write a brief summary or personal notes about this book..." />
              </div>
            </div>

            <div className={styles.right}>
              <label>Book Cover</label>

              <div className={styles.uploadBox}>
                <input
                  type="file"
                  id="cover"
                  hidden
                  accept="image/png, image/jpeg, image/webp"
                  onChange={(e) =>
                    setPreview(URL.createObjectURL(e.target.files[0]))
                  }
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
            <button type="submit" className={styles.save}>Save Book</button>
          </div>
        </div>
      </div>
    </section>
  );
}
