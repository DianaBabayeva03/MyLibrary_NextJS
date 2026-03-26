// "use client";

// import { useEffect, useState, useRef, useCallback } from "react";
// import { useRouter } from "next/navigation";
// import styles from "./Quotes.module.scss";
// import QuotesCard from "@/components/cards/QuotesCard";
// import axios from "axios";
// import { toast, ToastContainer } from "react-toastify";
// import { IoIosArrowDown } from "react-icons/io";
// import { FaSearch, FaDownload, FaTimes } from "react-icons/fa";
// import { IoShareSocialOutline } from "react-icons/io5";

// export default function Quotes() {
//   const router = useRouter();
//   const [quotes, setQuotes] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [search, setSearch] = useState("");
//   const [sortType, setSortType] = useState("");
//   const [selectedBook, setSelectedBook] = useState("");
//   const [shareQuote, setShareQuote] = useState(null);
//   const [shareLoading, setShareLoading] = useState(false);
//   const shareCardRef = useRef(null);

//   // Pagination
//   const [currentPage, setCurrentPage] = useState(1);
//   const quotesPerPage = 15;

//   useEffect(() => {
//     const fetchQuotes = async () => {
//       try {
//         const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/readora/quotes/getAllQuotes`, {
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

//   const handleDeleteQuote = async (id) => {
//     try {
//       await axios.delete(`${process.env.NEXT_PUBLIC_API_URL}/readora/quotes/deleteQuote/${id}`, {
//         withCredentials: true,
//       });
//       setQuotes(prev => prev.filter(q => q._id !== id));
//       toast.success("Quote uğurla silindi!");
//     } catch (err) {
//       console.log(err);
//       toast.error("Quote silinərkən xəta baş verdi!");
//     }
//   };

//   const handleSearch = (e) => {
//     setSearch(e.target.value);
//     setCurrentPage(1);
//   };

//   const handleSort = (e) => setSortType(e.target.value);

//   const handleBookFilter = (e) => {
//     setSelectedBook(e.target.value);
//     setCurrentPage(1);
//   };

//   const uniqueBooks = [
//     ...new Map(
//       quotes
//         .filter((q) => q.book?.bookTitle)
//         .map((q) => [q.book.bookTitle, q.book])
//     ).values(),
//   ];

//   const quoteCountByBook = quotes.reduce((acc, q) => {
//     const title = q.book?.bookTitle;
//     if (title) acc[title] = (acc[title] || 0) + 1;
//     return acc;
//   }, {});

//   const filteredQuotes = quotes
//     .filter((q) => {
//       const query = search.toLowerCase();
//       const matchesSearch =
//         q.book?.bookTitle.toLowerCase().includes(query) ||
//         (q.book?.bookAuthor && q.book.bookAuthor.toLowerCase().includes(query)) ||
//         q.bookQuote.toLowerCase().includes(query);
//       const matchesBook = !selectedBook || q.book?.bookTitle === selectedBook;
//       return matchesSearch && matchesBook;
//     })
//     .sort((a, b) => {
//       if (sortType === "new") return new Date(b.createdAt) - new Date(a.createdAt);
//       if (sortType === "old") return new Date(a.createdAt) - new Date(b.createdAt);
//       return 0;
//     });

//   // Pagination
//   const totalPages = Math.ceil(filteredQuotes.length / quotesPerPage);
//   const displayedQuotes = filteredQuotes.slice(
//     (currentPage - 1) * quotesPerPage,
//     currentPage * quotesPerPage
//   );

//   const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

//   // ── NEW: share as image ───────────────────────────────────────────────────
//   const handleShareOpen = (quote) => setShareQuote(quote);
//   const handleShareClose = () => setShareQuote(null);

//   const generateImage = async () => {
//     if (!shareCardRef.current) return null;
//     // dynamic import so it doesn't bloat the initial bundle
//     const html2canvas = (await import("html2canvas")).default;
//     const canvas = await html2canvas(shareCardRef.current, {
//       backgroundColor: "#faf8f4",
//       scale: 2,
//       useCORS: true,
//       allowTaint: true,
//     });
//     return canvas;
//   };

//   const handleDownload = async () => {
//     setShareLoading(true);
//     try {
//       const canvas = await generateImage();
//       if (!canvas) return;
//       const link = document.createElement("a");
//       link.download = `quote-${shareQuote._id}.png`;
//       link.href = canvas.toDataURL("image/png");
//       link.click();
//       toast.success("Şəkil yükləndi!");
//     } catch {
//       toast.error("Xəta baş verdi!");
//     } finally {
//       setShareLoading(false);
//     }
//   };

//   const handleNativeShare = async () => {
//     setShareLoading(true);
//     try {
//       const canvas = await generateImage();
//       if (!canvas) return;
//       canvas.toBlob(async (blob) => {
//         if (!blob) return;
//         const file = new File([blob], "quote.png", { type: "image/png" });
//         if (navigator.share && navigator.canShare?.({ files: [file] })) {
//           await navigator.share({
//             files: [file],
//             title: "Quote",
//             text: `"${shareQuote.bookQuote}" — ${shareQuote.book?.bookTitle || ""}`,
//           });
//         } else {
//           // fallback: just download
//           const link = document.createElement("a");
//           link.download = "quote.png";
//           link.href = canvas.toDataURL("image/png");
//           link.click();
//           toast.info("Paylaşım dəstəklənmir, şəkil yükləndi.");
//         }
//         setShareLoading(false);
//       }, "image/png");
//     } catch {
//       toast.error("Xəta baş verdi!");
//       setShareLoading(false);
//     }
//   };

//   return (
//     <>
//       <ToastContainer position="top-right" autoClose={3000} />
//       <section className={styles.quotes}>
//         <div className={styles.quotesContainer}>
//           <div className={styles.quotesContainerText}>
//             <div className={styles.quotesContent}>
//               <h1>Your Literary Treasure</h1>
//               <p>Collect the most powerful lines from the books you read and create your digital diary.</p>
//             </div>
//             <div className={styles.addQuotes}>
//               <button onClick={() => router.push("./addnewquote")}>+ Add a Quote</button>
//             </div>
//           </div>

//           <div className={styles.libraryFilters}>
//             <div className={styles.librarySearchBox}>
//               <span><FaSearch /></span>
//               <input type="text" placeholder="Search by book, author, quote..." value={search} onChange={handleSearch} />
//             </div>
//             <div className={styles.librarySortBox}>
//               <select value={sortType} onChange={handleSort}>
//                 <option value="new">Sort by: most recently added</option>
//                 <option value="old">Sort by: oldest added first</option>
//               </select>
//               <span><IoIosArrowDown /></span>
//             </div>
//           </div>

//           {/* ── NEW: book filter ──────────────────────────────────────────── */}
//           {uniqueBooks.length > 0 && (
//             <div className={styles.bookFilterRow}>
//               <button
//                 className={`${styles.bookFilterBtn} ${selectedBook === "" ? styles.bookFilterActive : ""}`}
//                 onClick={() => { setSelectedBook(""); setCurrentPage(1); }}
//               >
//                 All books
//                 <span className={styles.bookFilterCount}>{quotes.length}</span>
//               </button>
//               {uniqueBooks.map((book) => (
//                 <button
//                   key={book.bookTitle}
//                   className={`${styles.bookFilterBtn} ${selectedBook === book.bookTitle ? styles.bookFilterActive : ""}`}
//                   onClick={() => { setSelectedBook(book.bookTitle); setCurrentPage(1); }}
//                 >
//                   {book.bookTitle}
//                   <span className={styles.bookFilterCount}>{quoteCountByBook[book.bookTitle] || 0}</span>
//                 </button>
//               ))}
//             </div>
//           )}

//           <div className={styles.quotesBox}>
//             <div className={styles.quotesCards}>
//               {displayedQuotes.length === 0 ? (
//                 <p>No quotes have been added.</p>
//               ) : (
//                 displayedQuotes.map((q) => (
//                   <QuotesCard
//                     key={q._id}
//                     quoteId={q._id}
//                     quoteText={q.bookQuote}
//                     bookTitle={q.book?.bookTitle}
//                     bookCover={q.book?.bookCover}
//                     bookAuthor={q.book?.bookAuthor}
//                     pageNumber={q.bookPageNumber}
//                     userName={q.createdBy.name}
//                     avatar={q.createdBy.avatar}
//                     showAvatar={true}
//                     hideWish={true}
//                     onDelete={handleDeleteQuote}
//                     onShare={() => handleShareOpen(q)}
//                   />
//                 ))
//               )}
//             </div>
//           </div>

//           {/* Pagination */}
//           {totalPages > 1 && (
//             <div className={styles.pagination}>
//               {pageNumbers.map(num => (
//                 <button
//                   key={num}
//                   className={num === currentPage ? styles.active : ""}
//                   onClick={() => setCurrentPage(num)}
//                 >
//                   {num}
//                 </button>
//               ))}
//             </div>
//           )}
//         </div>
//       </section>

//       {/* ── NEW: share modal ─────────────────────────────────────────────── */}
//       {shareQuote && (
//         <div className={styles.shareOverlay} onClick={handleShareClose}>
//           <div className={styles.shareModal} onClick={(e) => e.stopPropagation()}>
//             <button className={styles.shareModalClose} onClick={handleShareClose}>
//               <FaTimes />
//             </button>

//             <p className={styles.shareModalTitle}>Share</p>

//             {/* This div is what gets captured as an image */}
//             <div className={styles.shareCard} ref={shareCardRef}>
//               <div className={styles.shareCardQuoteMark}>"</div>
//               <p className={styles.shareCardText}>{shareQuote.bookQuote}</p>
//               <div className={styles.shareCardMeta}>
//                 {shareQuote.book?.bookTitle && (
//                   <span className={styles.shareCardBook}>{shareQuote.book.bookTitle}</span>
//                 )}
//                 {shareQuote.book?.bookAuthor && (
//                   <span className={styles.shareCardAuthor}>— {shareQuote.book.bookAuthor}</span>
//                 )}
//               </div>
//               <div className={styles.shareCardBrand}>readora</div>
//             </div>

//             <div className={styles.shareActions}>
//               <button
//                 className={styles.shareActionBtn}
//                 onClick={handleDownload}
//                 disabled={shareLoading}
//               >
//                 <FaDownload />
//                 Download Image
//               </button>
//               <button
//                 className={`${styles.shareActionBtn} ${styles.shareActionPrimary}`}
//                 onClick={handleNativeShare}
//                 disabled={shareLoading}
//               >
//                 <IoShareSocialOutline />
//                 Share
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }

"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import styles from "./Quotes.module.scss";
import QuotesCard from "@/components/cards/QuotesCard";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import { IoIosArrowDown } from "react-icons/io";
import { FaSearch, FaDownload, FaTimes } from "react-icons/fa";
import { IoShareSocialOutline } from "react-icons/io5";

export default function Quotes() {
  const router = useRouter();
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [sortType, setSortType] = useState("");
  const [selectedBook, setSelectedBook] = useState("");
  const [shareQuote, setShareQuote] = useState(null);
  const [shareLoading, setShareLoading] = useState(false);
  const shareCardRef = useRef(null);

  // ── NEW: delete confirm modal ─────────────────────────────────────────────
  const [pendingDeleteId, setPendingDeleteId] = useState(null);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const quotesPerPage = 15;

  useEffect(() => {
    const fetchQuotes = async () => {
      try {
        const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/readora/quotes/getAllQuotes`, {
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
      await axios.delete(`${process.env.NEXT_PUBLIC_API_URL}/readora/quotes/deleteQuote/${id}`, {
        withCredentials: true,
      });
      setQuotes(prev => prev.filter(q => q._id !== id));
      setPendingDeleteId(null);
      toast.success("Quote uğurla silindi!");
    } catch (err) {
      console.log(err);
      toast.error("Quote silinərkən xəta baş verdi!");
    }
  };

  const handleSearch = (e) => {
    setSearch(e.target.value);
    setCurrentPage(1);
  };

  const handleSort = (e) => setSortType(e.target.value);

  const handleBookFilter = (e) => {
    setSelectedBook(e.target.value);
    setCurrentPage(1);
  };

  const uniqueBooks = [
    ...new Map(
      quotes
        .filter((q) => q.book?.bookTitle)
        .map((q) => [q.book.bookTitle, q.book])
    ).values(),
  ];

  const quoteCountByBook = quotes.reduce((acc, q) => {
    const title = q.book?.bookTitle;
    if (title) acc[title] = (acc[title] || 0) + 1;
    return acc;
  }, {});

  const filteredQuotes = quotes
    .filter((q) => {
      const query = search.toLowerCase();
      const matchesSearch =
        q.book?.bookTitle.toLowerCase().includes(query) ||
        (q.book?.bookAuthor && q.book.bookAuthor.toLowerCase().includes(query)) ||
        q.bookQuote.toLowerCase().includes(query);
      const matchesBook = !selectedBook || q.book?.bookTitle === selectedBook;
      return matchesSearch && matchesBook;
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

  const handleShareOpen = (quote) => setShareQuote(quote);
  const handleShareClose = () => setShareQuote(null);

  const generateImage = async () => {
    if (!shareCardRef.current) return null;
    const html2canvas = (await import("html2canvas")).default;
    const canvas = await html2canvas(shareCardRef.current, {
      backgroundColor: "#faf8f4",
      scale: 2,
      useCORS: true,
      allowTaint: true,
    });
    return canvas;
  };

  const handleDownload = async () => {
    setShareLoading(true);
    try {
      const canvas = await generateImage();
      if (!canvas) return;
      const link = document.createElement("a");
      link.download = `quote-${shareQuote._id}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
      toast.success("Şəkil yükləndi!");
    } catch {
      toast.error("Xəta baş verdi!");
    } finally {
      setShareLoading(false);
    }
  };

  const handleNativeShare = async () => {
    setShareLoading(true);
    try {
      const canvas = await generateImage();
      if (!canvas) return;
      canvas.toBlob(async (blob) => {
        if (!blob) return;
        const file = new File([blob], "quote.png", { type: "image/png" });
        if (navigator.share && navigator.canShare?.({ files: [file] })) {
          await navigator.share({
            files: [file],
            title: "Quote",
            text: `"${shareQuote.bookQuote}" — ${shareQuote.book?.bookTitle || ""}`,
          });
        } else {
          const link = document.createElement("a");
          link.download = "quote.png";
          link.href = canvas.toDataURL("image/png");
          link.click();
          toast.info("Paylaşım dəstəklənmir, şəkil yükləndi.");
        }
        setShareLoading(false);
      }, "image/png");
    } catch {
      toast.error("Xəta baş verdi!");
      setShareLoading(false);
    }
  };

  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />

      {pendingDeleteId && (
        <div className={styles.deleteOverlay}>
          <div className={styles.deleteDialog}>
            <p>Are you sure you want to delete this quote?</p>
            <div className={styles.deleteDialogActions}>
              <button
                className={styles.deleteConfirmBtn}
                onClick={() => handleDeleteQuote(pendingDeleteId)}
              >
                Delete
              </button>
              <button
                className={styles.deleteCancelBtn}
                onClick={() => setPendingDeleteId(null)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <section className={styles.quotes}>
        <div className={styles.quotesContainer}>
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

          {uniqueBooks.length > 0 && (
            <div className={styles.bookFilterRow}>
              <button
                className={`${styles.bookFilterBtn} ${selectedBook === "" ? styles.bookFilterActive : ""}`}
                onClick={() => { setSelectedBook(""); setCurrentPage(1); }}
              >
                All books
                <span className={styles.bookFilterCount}>{quotes.length}</span>
              </button>
              {uniqueBooks.map((book) => (
                <button
                  key={book.bookTitle}
                  className={`${styles.bookFilterBtn} ${selectedBook === book.bookTitle ? styles.bookFilterActive : ""}`}
                  onClick={() => { setSelectedBook(book.bookTitle); setCurrentPage(1); }}
                >
                  {book.bookTitle}
                  <span className={styles.bookFilterCount}>{quoteCountByBook[book.bookTitle] || 0}</span>
                </button>
              ))}
            </div>
          )}

          <div className={styles.quotesBox}>
            <div className={styles.quotesCards}>
              {displayedQuotes.length === 0 ? (
                <p>No quotes have been added.</p>
              ) : (
                displayedQuotes.map((q) => (
                  <QuotesCard
                    key={q._id}
                    quoteId={q._id}
                    quoteText={q.bookQuote}
                    bookTitle={q.book?.bookTitle}
                    bookCover={q.book?.bookCover}
                    bookAuthor={q.book?.bookAuthor}
                    pageNumber={q.bookPageNumber}
                    userName={q.createdBy.name}
                    avatar={q.createdBy.avatar}
                    showAvatar={true}
                    hideWish={true}
                    onDelete={(id) => setPendingDeleteId(id)}
                    onShare={() => handleShareOpen(q)}
                  />
                ))
              )}
            </div>
          </div>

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

      {shareQuote && (
        <div className={styles.shareOverlay} onClick={handleShareClose}>
          <div className={styles.shareModal} onClick={(e) => e.stopPropagation()}>
            <button className={styles.shareModalClose} onClick={handleShareClose}>
              <FaTimes />
            </button>
            <p className={styles.shareModalTitle}>Share</p>
            <div className={styles.shareCard} ref={shareCardRef}>
              <div className={styles.shareCardQuoteMark}>"</div>
              <p className={styles.shareCardText}>{shareQuote.bookQuote}</p>
              <div className={styles.shareCardMeta}>
                {shareQuote.book?.bookTitle && (
                  <span className={styles.shareCardBook}>{shareQuote.book.bookTitle}</span>
                )}
                {shareQuote.book?.bookAuthor && (
                  <span className={styles.shareCardAuthor}>— {shareQuote.book.bookAuthor}</span>
                )}
              </div>
              <div className={styles.shareCardBrand}>readora</div>
            </div>
            <div className={styles.shareActions}>
              <button
                className={styles.shareActionBtn}
                onClick={handleDownload}
                disabled={shareLoading}
              >
                <FaDownload />
                Download Image
              </button>
              <button
                className={`${styles.shareActionBtn} ${styles.shareActionPrimary}`}
                onClick={handleNativeShare}
                disabled={shareLoading}
              >
                <IoShareSocialOutline />
                Share
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}