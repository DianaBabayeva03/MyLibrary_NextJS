"use client";

import { FaSearch} from "react-icons/fa";
import { IoIosArrowDown } from "react-icons/io";
import styles from "./Library.module.scss";
import StarRating from "@/components/ui/rating/StarRating";
import { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { toast, ToastContainer } from "react-toastify";
// import Link from "next/link";

export default function Library() {

  //rating hissesini fix ele
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [sortType, setSortType] = useState("");
  const router = useRouter();

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const {data} = await axios.get("http://localhost:5000/readora/books/getUserBooks",
          {
            withCredentials: true
          }
        );
        setBooks(data);
      } catch (err) {
        console.log(err.response?.data || err.message);
        toast.error("kitablari getirerken xeta bash verdi");
      }
    };
    fetchBooks();
  }, [])

  const handleSearch = (event) => {
    setSearch(event.target.value);
  };
  
  const handleSorted = (event) => {
    setSortType(event.target.value)
  }

  const searchSortData = books
  .filter((item) => {
    const book = search.toLowerCase();
    return (
      item.bookTitle.toLowerCase().includes(book) || item.bookAuthor.toLowerCase().includes(book) || item.bookGenre.toLowerCase().includes(book)
    )
  })
  .sort((a,b) => {
    if(sortType === "new"){
      return new Date(b.createdAt) - new Date(a.createdAt)
    } else if(sortType === "old"){
      return new Date(a.createdAt) - new Date(b.createdAt)
    }
    return 0
  })

  return (
    <>
      <main className={styles.libraryContent}>
        <ToastContainer
          position="top-right" 
          autoClose={3000} 
          hideProgressBar={false} 
          closeOnClick 
          pauseOnHover 
          draggable 
          theme="light" 
        />
        <div className={styles.libraryContentContainer}>
          <h1>My Library</h1>
          <div className={styles.libraryFilters}>
            <div className={styles.librarySearchBox}>
              <span>
                <FaSearch />
              </span>
              <input
                type="text"
                value={search}
                onChange={handleSearch}
                placeholder="Search by book title, author, or genre..."
              />
            </div>
            <div className={styles.librarySortBox}>
              <select value={sortType} onChange={handleSorted} >
                <option value="new">Sort by: most recently added</option>
                <option value="old">Sort by: newest added first</option>
              </select>
              <span>
                <IoIosArrowDown />
              </span>
            </div>
          </div>
          
          <div className={styles.libraryBooksCards}>
            {searchSortData.map((book) => {
              const starValue = book.bookRating || 0;
              return (
                <div onClick={() => router.push(`/bookdetails/${book._id}`)} key={book._id} className={styles.libraryBookCard}>
                  <div className={styles.bookImg}>
                    <img src={book.bookCover} alt={book.bookTitle} />
                  </div>

                  <div className={styles.bookText}>
                    <h3>{book.bookTitle}</h3>
                    <h4>{book.bookAuthor}</h4>

                    <div className={styles.bookRaiting}>
                      <StarRating rating={starValue} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </>
  );
}