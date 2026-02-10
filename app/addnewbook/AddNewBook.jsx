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

// "use client";
// import { LuImagePlus } from "react-icons/lu";
// import styles from "./AddNewBook.module.scss";
// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import axios from "axios";

// export default function AddNewBook() {
//   const router = useRouter();
//   const [preview, setPreview] = useState(null);
//   const [formData, setFormData] = useState({
//     bookTitle: "",
//     bookAuthor: "",
//     bookGenre: "",
//     bookYear: "",
//     isbnCode: "",
//     notes: "",
//     bookCover: "",
//   });
  
//   const handleImageChange = (e) => {
//   const file = e.target.files[0];
//   if (!file) return;

//   setFormData({
//     ...formData,
//     bookCover: file, // hələlik backend-ə göndərmirik
//    });

//     setPreview(URL.createObjectURL(file));
//   };

//   const handleChange = (e) => {
//     setFormData({
//       ...formData, 
//       [e.target.name]: e.target.value,
//     })
//   }

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       await axios.post("http://localhost:5000/readora/books/newBook", formData,
//         {
//           withCredentials: true,
//         }
//       )
//       alert("kitab ugurla elave edilmishdir");
//       router.push("/library")//routeun duzgunluyune bax
//     } catch (err) {
//       console.log(err.response?.data || err.message);
//       alert("kitab elave ederken xeta bash verdi");
      
//     }
//   }

//   return (
//     <section className={styles.addNewBook}>
//       <div className={styles.addNewBookContainer}>
//         <div className={styles.addNewBookText}>
//           <h1>Add New Book</h1>
//           <p>
//             Fill in the details below to add a new book to your personal collection.
//           </p>
//         </div>

//         <div className={styles.addNewBookCard}>
//           <form id="addBookForm" onSubmit={handleSubmit} className={styles.form}>

//             <div className={styles.left}>
//               <div className={styles.formGroup}>
//                 <label>Book Title <span>*</span></label>
//                 <input name="bookTitle" onChange={handleChange} type="text" placeholder="e.g. The Great Gatsby" />
//               </div>

//               <div className={styles.formGroup}>
//                 <label>Author <span>*</span></label>
//                 <input name="bookAuthor" onChange={handleChange} type="text" placeholder="e.g. F. Scott Fitzgerald" />
//               </div>

//               <div className={styles.row}>
//                 <div className={styles.formGroup}>
//                   <label>Genre</label>
//                   <select name="bookGenre" onChange={handleChange} value={formData.bookGenre}>
//                     <option value="">Select Genre</option>
//                     <option value="classic">Classic</option>
//                     <option value="drama">Drama</option>
//                     <option value="psychology">Psychology</option>
//                   </select>
//                 </div>

//                 <div className={styles.formGroup}>
//                   <label>Year</label>
//                   <input name="bookYear" onChange={handleChange} type="number" placeholder="2024" />
//                 </div>
//               </div>

//               <div className={styles.formGroup}>
//                 <label>ISBN Code</label>
//                 <input name="isbnCode" onChange={handleChange} type="text" placeholder="978-0-00-000000-0" />
//               </div>

//               <div className={styles.formGroup}>
//                 <label>Synopsis / Notes</label>
//                 <textarea name="notes" onChange={handleChange} placeholder="Write a brief summary or personal notes about this book..." />
//               </div>
//             </div>

//             <div className={styles.right}>
//               <label>Book Cover</label>

//               <div className={styles.uploadBox}>
//                 <input
//                   type="file"
//                   id="cover"
//                   name="bookCover"
//                   hidden
//                   accept="image/png, image/jpeg, image/webp"
//                   onChange={handleImageChange}
//                 />

//                 {preview ? (
//                   <img src={preview} alt="preview" />
//                 ) : (
//                   <>
//                     <div className={styles.icon}><LuImagePlus /></div>
//                     <p>Upload Cover Image</p>
//                     <span>Drag & drop your image here, or click to browse</span>

//                     <label htmlFor="cover" className={styles.browseBtn}>
//                       <span>Browse Files</span>
//                     </label>

//                     <p>Supported formats: JPG, PNG, WEBP</p>
//                   </>
//                 )}
//               </div>
//             </div>
//           </form>

//           <div className={styles.buttons}>
//             <button type="reset" className={styles.cancel}>Cancel</button>
//             <button type="submit" form="addBookForm" className={styles.save}>Save Book</button>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }


"use client";
import { LuImagePlus } from "react-icons/lu";
import styles from "./AddNewBook.module.scss";
import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function AddNewBook() {
  const router = useRouter();
  const [preview, setPreview] = useState(null);
  const [formData, setFormData] = useState({
    bookTitle: "",
    bookAuthor: "",
    bookGenre: "",
    bookYear: "",
    isbnCode: "",
    notes: "",
    bookStatus: "",
    bookCover: "", // backend default URL istifadə edəcək
  });
  
  // ✅ Image preview üçün
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setPreview(URL.createObjectURL(file));

    // backend-ə file göndərmə, default URL istifadə olunacaq
    setFormData({
      ...formData,
      bookCover: "", // boş qoyuruq, backend default URL ilə əlavə edəcək
    });
  };

  // ✅ Form input dəyişiklikləri
  const handleChange = (e) => {
    setFormData({
      ...formData, 
      [e.target.name]: e.target.value,
    });
  };

  // ✅ Form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // bookYear number olaraq göndər
      const payload = {
        ...formData,
        bookYear: Number(formData.bookYear),
        bookCover: formData.bookCover || undefined,
      };

      await axios.post("http://localhost:5000/readora/books/newBook", payload, {
        withCredentials: true,
      });

      alert("Kitab uğurla əlavə edildi!");
      router.push("/library"); // route-u yoxla
    } catch (err) {
      console.log(err.response?.data || err.message);
      alert("Kitab əlavə edərkən xəta baş verdi");
    }
  };

  return (
    <section className={styles.addNewBook}>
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
                    <option value="classic">Classic</option>
                    <option value="drama">Drama</option>
                    <option value="psychology">Psychology</option>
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
                  <label htmlFor="">Status</label>
                  <select name="bookStatus" value={formData.bookRating} onChange={handleChange}>
                  <option value="">Kitab statusunu seç</option>
                  <option value="willRead">Oxuyacağam</option>
                  <option value="read">Oxudum</option>
                  <option value="reading">Oxuyuram</option>
                  <option value="abandoned">Yarıda buraxdım</option>
                </select>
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