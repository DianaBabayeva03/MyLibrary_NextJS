// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import styles from "./Quotes.module.scss";
// import QuotesCard from "@/components/cards/QuotesCard";
// import axios from "axios";
// import { toast, ToastContainer } from "react-toastify";
// import { IoIosArrowDown } from "react-icons/io";
// import { FaSearch } from "react-icons/fa";

// export default function Quotes() {
//   const router = useRouter();
//   const [quotes, setQuotes] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [search, setSearch] = useState("");
//   const [sortType, setSortType] = useState("");

//   // Pagination state
//   const [currentPage, setCurrentPage] = useState(1);
//   const quotesPerPage = 15;

//   useEffect(() => {
//     const fetchQuotes = async () => {
//       try {
//         const res = await axios.get("http://localhost:5000/readora/quotes/getAllQuotes", {
//           withCredentials: true,
//         });
//         setQuotes(res.data);
//       } catch (err) {
//         console.log(err);
//         toast.error("Quotes yüklənərkən xəta baş verdi!");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchQuotes();
//   }, []);

//   if (loading) return <p>Yüklənir...</p>;

//    const displayedQuotes = quotes.slice(
//     (currentPage - 1) * quotesPerPage,
//     currentPage * quotesPerPage
//   );

//   const totalPages = Math.ceil(quotes.length / quotesPerPage);

//   const pageNumbers = [];
//   for (let i = 1; i <= totalPages; i++) pageNumbers.push(i);

//     const handleDeleteQuote = async (id) => {
//         try {
//             await axios.delete(`http://localhost:5000/readora/quotes/deleteQuote/${id}`, {
//             withCredentials: true,
//             });
//             // UI-də silinmiş quote-u çıxarırıq
//             setQuotes((prev) => prev.filter((quote) => quote._id !== id));
//             toast.success("Quote uğurla silindi!");
//         } catch (error) {
//             console.log(error);
//             toast.error("Quote silinərkən xəta baş verdi!");
//         }
//     };

//     const handleSearch = (event) => {
//     setSearch(event.target.value);
//   };

//   const handleSorted = (event) => {
//     setSortType(event.target.value);
//   };

//   const searchSortData = quotes
//     .filter((item) => {
//       const quote = search.toLowerCase();
//       return (
//         item.bookTitle.toLowerCase().includes(book) ||
//         item.bookAuthor.toLowerCase().includes(book) ||
//         item.quoteText.toLowerCase().includes(book)
//       );
//     })
//     .sort((a, b) => {
//       if (sortType === "new") {
//         return new Date(b.createdAt) - new Date(a.createdAt);
//       } else if (sortType === "old") {
//         return new Date(a.createdAt) - new Date(b.createdAt);
//       }
//       return 0;
//     });

//   return (
//     <>
//       <ToastContainer
//         position="top-right"
//         autoClose={3000}
//         hideProgressBar={false}
//         closeOnClick
//         pauseOnHover
//         draggable
//         theme="light"
//       />
//       <section className={styles.quotes}>
//         <div className={styles.quotesContainer}>
//           <div className={styles.quotesContainerText}>
//             <div className={styles.quotesContent}>
//               <h1>Your Literary Treasure</h1>
//               <p>
//                 Collect the most powerful lines from the books you read and create
//                 your digital diary.
//               </p>
//             </div>

//             <div className={styles.addQuotes}>
//               <button onClick={() => router.push("./addnewquote")}>+ Add a Quote</button>
//             </div>
//           </div>
//         <div className={styles.libraryFilters}>
//             <div className={styles.librarySearchBox}>
//               <span>
//                 <FaSearch />
//               </span>
//               <input
//                 type="text"
//                 value={search}
//                 onChange={handleSearch}
//                 placeholder="Search by book title, author, or genre..."
//               />
//             </div>
//             <div className={styles.librarySortBox}>
//               <select value={sortType} onChange={handleSorted}>
//                 <option value="new">Sort by: most recently added</option>
//                 <option value="old">Sort by: oldest added first</option>
//               </select>
//               <span>
//                 <IoIosArrowDown />
//               </span>
//             </div>
//           </div>
//           <div className={styles.quotesBox}>
//             <div className={styles.quotesCards}>
//               {displayedQuotes.length === 0 ? (
//                 <p>Heç bir quote əlavə olunmayıb.</p>
//               ) : (
//                 searchSortData.map((quote) => (
//                   <QuotesCard
//                     key={quote._id}
//                     quoteId={quote._id}
//                     quoteText={quote.bookQuote}
//                     bookTitle={quote.book.bookTitle}
//                     bookCover={quote.book.bookCover}
//                     bookAuthor={quote.book.bookAuthor}
//                     pageNumber={quote.bookPageNumber}
//                     userName={quote.createdBy.name}
//                     avatar={quote.createdBy.avatar}
//                     onDelete={handleDeleteQuote}
//                   />
//                 ))
//               )}
//             </div>

           
//           </div>
//            {/* Pagination with numbers */}
//             {totalPages > 1 && (
//               <div className={styles.pagination}>
//                 {pageNumbers.map((num) => (
//                   <button
//                     key={num}
//                     className={num === currentPage ? styles.active : ""}
//                     onClick={() => setCurrentPage(num)}
//                   >
//                     {num}
//                   </button>
//                 ))}
//               </div>
//             )}
//         </div>
//       </section>
//     </>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./Quotes.module.scss";
import QuotesCard from "@/components/cards/QuotesCard";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import { IoIosArrowDown } from "react-icons/io";
import { FaSearch } from "react-icons/fa";

export default function Quotes() {
  const router = useRouter();
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [sortType, setSortType] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const quotesPerPage = 15;

  useEffect(() => {
    const fetchQuotes = async () => {
      try {
        const res = await axios.get("http://localhost:5000/readora/quotes/getAllQuotes", {
          withCredentials: true,
        });
        setQuotes(res.data);
      } catch (err) {
        console.log(err);
        toast.error("Quotes yüklənərkən xəta baş verdi!");
      } finally {
        setLoading(false);
      }
    };
    fetchQuotes();
  }, []);

  if (loading) return <p>Yüklənir...</p>;

  const handleDeleteQuote = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/readora/quotes/deleteQuote/${id}`, {
        withCredentials: true,
      });
      setQuotes(prev => prev.filter(q => q._id !== id));
      toast.success("Quote uğurla silindi!");
    } catch (err) {
      console.log(err);
      toast.error("Quote silinərkən xəta baş verdi!");
    }
  };

  const handleSearch = (e) => setSearch(e.target.value);
  const handleSort = (e) => setSortType(e.target.value);

  // Filter & Sort
  const filteredQuotes = quotes
    .filter((q) => {
      const query = search.toLowerCase();
      return (
        q.book.bookTitle.toLowerCase().includes(query) ||
        (q.book.bookAuthor && q.book.bookAuthor.toLowerCase().includes(query)) ||
        q.bookQuote.toLowerCase().includes(query)
      );
    })
    .sort((a, b) => {
      if (sortType === "new") return new Date(b.createdAt) - new Date(a.createdAt);
      if (sortType === "old") return new Date(a.createdAt) - new Date(b.createdAt);
      return 0;
    });

  // Pagination
  const totalPages = Math.ceil(filteredQuotes.length / quotesPerPage);
  const displayedQuotes = filteredQuotes.slice(
    (currentPage - 1) * quotesPerPage,
    currentPage * quotesPerPage
  );

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />
      <section className={styles.quotes}>
        <div className={styles.quotesContainer}>
          {/* Header & Add Quote */}
          <div className={styles.quotesContainerText}>
            <div className={styles.quotesContent}>
              <h1>Your Literary Treasure</h1>
              <p>Collect the most powerful lines from the books you read and create your digital diary.</p>
            </div>
            <div className={styles.addQuotes}>
              <button onClick={() => router.push("./addnewquote")}>+ Add a Quote</button>
            </div>
          </div>

          <div className={styles.libraryFilters}>
            <div className={styles.librarySearchBox}>
              <span><FaSearch /></span>
              <input type="text" placeholder="Search by book, author, quote..." value={search} onChange={handleSearch} />
            </div>
            <div className={styles.librarySortBox}>
              <select value={sortType} onChange={handleSort}>
                <option value="new">Sort by: most recently added</option>
                <option value="old">Sort by: oldest added first</option>
              </select>
              <span><IoIosArrowDown /></span>
            </div>
          </div>

          <div className={styles.quotesBox}>
            <div className={styles.quotesCards}>
              {displayedQuotes.length === 0 ? (
                <p>Heç bir quote əlavə olunmayıb.</p>
              ) : (
                displayedQuotes.map((q) => (
                  <QuotesCard
                    key={q._id}
                    quoteId={q._id}
                    quoteText={q.bookQuote}
                    bookTitle={q.book.bookTitle}
                    bookCover={q.book.bookCover}
                    bookAuthor={q.book.bookAuthor}
                    pageNumber={q.bookPageNumber}
                    userName={q.createdBy.name}
                    avatar={q.createdBy.avatar}
                    onDelete={handleDeleteQuote}
                  />
                ))
              )}
            </div>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className={styles.pagination}>
              {pageNumbers.map(num => (
                <button
                  key={num}
                  className={num === currentPage ? styles.active : ""}
                  onClick={() => setCurrentPage(num)}
                >
                  {num}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}