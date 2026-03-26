"use client";

import { LuBook, LuBookOpen } from "react-icons/lu";
import styles from "./Header.module.scss";
import { FaSearch, FaQuoteLeft, FaUser, FaHome, FaPlus, FaBook, FaBookReader } from "react-icons/fa";
import { TiThMenu } from "react-icons/ti";
import { IoClose } from "react-icons/io5";
import { useRouter } from "next/navigation";
import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { useAuth } from "@/context/AuthContext";
import axios from "axios";

function highlight(text, query) {
  if (!query || !text) return text;
  const regex = new RegExp(
    `(${query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`,
    "gi"
  );
  const parts = String(text).split(regex);
  return parts.map((part, i) =>
    regex.test(part) ? <mark key={i}>{part}</mark> : part
  );
}

export default function Header() {
  const router = useRouter();
  const { user } = useAuth();
  const API_URL = useMemo(() => process.env.NEXT_PUBLIC_API_URL, []);

  const [menuOpen, setMenuOpen] = useState(false);

  // Desktop search
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState({ books: [], quotes: [] });
  const [loading, setLoading] = useState(false);

  // Mobile search
  const [mobileQuery, setMobileQuery] = useState("");
  const [mobileResults, setMobileResults] = useState({ books: [], quotes: [] });
  const [mobileLoading, setMobileLoading] = useState(false);

  // Shared data cache
  const [allData, setAllData] = useState({ books: [], quotes: [] });
  const [dataLoaded, setDataLoaded] = useState(false);

  const searchRef = useRef(null);
  const inputRef = useRef(null);
  const mobileInputRef = useRef(null);
  const debounceRef = useRef(null);
  const mobileDebounceRef = useRef(null);

  // Body scroll kilidlə
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  // Desktop input focus
  useEffect(() => {
    if (searchOpen && inputRef.current) inputRef.current.focus();
  }, [searchOpen]);

  // Mobile input focus + reset
  useEffect(() => {
    if (menuOpen && mobileInputRef.current) {
      setTimeout(() => mobileInputRef.current?.focus(), 420);
    }
    if (!menuOpen) {
      setMobileQuery("");
      setMobileResults({ books: [], quotes: [] });
    }
  }, [menuOpen]);

  // Kənara klik — desktop search bağla
  useEffect(() => {
    const handler = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        closeSearch();
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Data fetch — yalnız bir dəfə
  useEffect(() => {
    if (!(searchOpen || menuOpen) || dataLoaded) return;
    const fetchAllData = async () => {
      try {
        const [booksRes, quotesRes] = await Promise.all([
          axios.get(`${API_URL}/readora/books/getUserBooks`, { withCredentials: true }),
          axios.get(`${API_URL}/readora/quotes/getAllQuotes`, { withCredentials: true }),
        ]);
        setAllData({
          books: booksRes.data || [],
          quotes: quotesRes.data || [],
        });
        setDataLoaded(true);
      } catch (err) {
        console.error("Data fetch error:", err);
      }
    };
    fetchAllData();
  }, [searchOpen, menuOpen, dataLoaded, API_URL]);

  // Desktop filter
  useEffect(() => {
    if (!query.trim()) {
      setResults({ books: [], quotes: [] });
      setLoading(false);
      return;
    }
    setLoading(true);
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      const q = query.toLowerCase();
      setResults({
        books: allData.books
          .filter((b) => b.bookTitle?.toLowerCase().includes(q) || b.bookAuthor?.toLowerCase().includes(q))
          .slice(0, 4),
        quotes: allData.quotes
          .filter((q2) => q2.bookQuote?.toLowerCase().includes(q))
          .slice(0, 3),
      });
      setLoading(false);
    }, 300);
    return () => clearTimeout(debounceRef.current);
  }, [query, allData]);

  // Mobile filter
  useEffect(() => {
    if (!mobileQuery.trim()) {
      setMobileResults({ books: [], quotes: [] });
      setMobileLoading(false);
      return;
    }
    setMobileLoading(true);
    clearTimeout(mobileDebounceRef.current);
    mobileDebounceRef.current = setTimeout(() => {
      const q = mobileQuery.toLowerCase();
      setMobileResults({
        books: allData.books
          .filter((b) => b.bookTitle?.toLowerCase().includes(q) || b.bookAuthor?.toLowerCase().includes(q))
          .slice(0, 4),
        quotes: allData.quotes
          .filter((q2) => q2.bookQuote?.toLowerCase().includes(q))
          .slice(0, 3),
      });
      setMobileLoading(false);
    }, 300);
    return () => clearTimeout(mobileDebounceRef.current);
  }, [mobileQuery, allData]);

  const closeSearch = useCallback(() => {
    setSearchOpen(false);
    setQuery("");
    setResults({ books: [], quotes: [] });
    setLoading(false);
  }, []);

  const handleIconClick = useCallback(() => {
    searchOpen ? closeSearch() : setSearchOpen(true);
  }, [searchOpen, closeSearch]);

  const handleNav = useCallback((path) => {
    router.push(path);
    setMenuOpen(false);
  }, [router]);

  const hasResults = results.books.length > 0 || results.quotes.length > 0;
  const showDropdown = searchOpen && query.trim().length > 0;
  const mobileHasResults = mobileResults.books.length > 0 || mobileResults.quotes.length > 0;

  if (!user) return null;

  return (
    <>
      <header className={styles.header}>
        <div className={styles.headerContainer}>
          <div className={styles.headerLogo}>
            <LuBook className={styles.luBook} />
            <h1>Readora</h1>
          </div>

          <nav className={styles.navBar}>
            <ul>
              <li onClick={() => router.push("/dashboard")}>Home</li>
              <li onClick={() => router.push("/library")}>Library</li>
              <li onClick={() => router.push("/addnewbook")}>Add a Book</li>
              <li onClick={() => router.push("/quotes")}>Quotes</li>
              <li onClick={() => router.push("/authors")}>Authors</li>
            </ul>
          </nav>

          <div className={styles.profileBox}>
            {/* Desktop Search */}
            <div className={styles.searchInp} ref={searchRef}>
              <div className={`${styles.searchBar} ${searchOpen ? styles.searchBarOpen : ""}`}>
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Kitab, quote..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Escape" && closeSearch()}
                />
                {query && (
                  <button className={styles.clearBtn} onClick={() => setQuery("")}>
                    <IoClose />
                  </button>
                )}
              </div>

              <FaSearch className={styles.searchIcon} onClick={handleIconClick} />

              {showDropdown && (
                <div className={styles.searchDropdown}>
                  {loading ? (
                    <div className={styles.dropdownLoading}>
                      <div className={styles.spinner} />
                      Axtarılır...
                    </div>
                  ) : hasResults ? (
                    <>
                      {results.books.length > 0 && (
                        <div className={styles.dropdownSection}>
                          <p className={styles.sectionTitle}>Kitablar</p>
                          {results.books.map((book) => (
                            <div
                              key={book._id}
                              className={styles.dropdownItem}
                              onClick={() => { router.push(`/library/${book._id}`); closeSearch(); }}
                            >
                              <LuBookOpen className={styles.itemIcon} />
                              <div className={styles.itemInfo}>
                                <span className={styles.itemName}>{highlight(book.bookTitle, query)}</span>
                                <span className={styles.itemSub}>{book.bookAuthor}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                      {results.quotes.length > 0 && (
                        <div className={styles.dropdownSection}>
                          <p className={styles.sectionTitle}>Quotes</p>
                          {results.quotes.map((quote) => (
                            <div
                              key={quote._id}
                              className={styles.dropdownItem}
                              onClick={() => { router.push(`/quotes/${quote._id}`); closeSearch(); }}
                            >
                              <FaQuoteLeft className={styles.itemIcon} />
                              <div className={styles.itemInfo}>
                                <span className={styles.itemName}>{highlight(quote.bookQuote, query)}</span>
                                <span className={styles.itemSub}>{quote.book?.bookTitle}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <div className={styles.dropdownEmpty}>
                      &ldquo;{query}&rdquo; üçün nəticə tapılmadı
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className={styles.line}></div>

            <div className={styles.myProfile}>
              <span><FaUser /></span>
              <h3 onClick={() => router.push("/myprofile")}>My Profile</h3>
            </div>
          </div>

          <button className={styles.hamburger} onClick={() => setMenuOpen(true)} aria-label="Open menu">
            <TiThMenu />
          </button>
        </div>
      </header>

      {/* Overlay */}
      <div
        className={`${styles.overlay} ${menuOpen ? styles.overlayVisible : ""}`}
        onClick={() => setMenuOpen(false)}
      />

      {/* Mobile Slide Menu */}
      <div className={`${styles.mobileMenu} ${menuOpen ? styles.open : ""}`}>
        <div className={styles.mobileMenuHeader}>
          <div className={styles.mobileMenuLogo}>
            <LuBook />
            <span>Readora</span>
          </div>
          <button className={styles.closeBtn} onClick={() => setMenuOpen(false)} aria-label="Close menu">
            <IoClose />
          </button>
        </div>

        {/* Mobile Search */}
        <div className={styles.mobileSearch}>
          <div className={styles.mobileSearchBar}>
            <FaSearch className={styles.mobileSearchIcon} />
            <input
              ref={mobileInputRef}
              type="text"
              placeholder="Kitab, quote axtar..."
              value={mobileQuery}
              onChange={(e) => setMobileQuery(e.target.value)}
            />
            {mobileQuery && (
              <button className={styles.mobileClearBtn} onClick={() => setMobileQuery("")}>
                <IoClose />
              </button>
            )}
          </div>

          {mobileQuery.trim().length > 0 && (
            <div className={styles.mobileDropdown}>
              {mobileLoading ? (
                <div className={styles.mobileDropdownLoading}>
                  <div className={styles.spinner} />
                  Axtarılır...
                </div>
              ) : mobileHasResults ? (
                <>
                  {mobileResults.books.length > 0 && (
                    <div className={styles.mobileDropdownSection}>
                      <p className={styles.mobileSectionTitle}>Kitablar</p>
                      {mobileResults.books.map((book) => (
                        <div
                          key={book._id}
                          className={styles.mobileDropdownItem}
                          onClick={() => handleNav(`/library/${book._id}`)}
                        >
                          <LuBookOpen className={styles.mobileItemIcon} />
                          <div className={styles.mobileItemInfo}>
                            <span className={styles.mobileItemName}>{highlight(book.bookTitle, mobileQuery)}</span>
                            <span className={styles.mobileItemSub}>{book.bookAuthor}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                  {mobileResults.quotes.length > 0 && (
                    <div className={styles.mobileDropdownSection}>
                      <p className={styles.mobileSectionTitle}>Quotes</p>
                      {mobileResults.quotes.map((quote) => (
                        <div
                          key={quote._id}
                          className={styles.mobileDropdownItem}
                          onClick={() => handleNav(`/quotes/${quote._id}`)}
                        >
                          <FaQuoteLeft className={styles.mobileItemIcon} />
                          <div className={styles.mobileItemInfo}>
                            <span className={styles.mobileItemName}>{highlight(quote.bookQuote, mobileQuery)}</span>
                            <span className={styles.mobileItemSub}>{quote.book?.bookTitle}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <div className={styles.mobileDropdownEmpty}>
                  &ldquo;{mobileQuery}&rdquo; üçün nəticə tapılmadı
                </div>
              )}
            </div>
          )}
        </div>

        <div className={styles.mobileDivider} />

        <ul className={styles.mobileNavList}>
          <li onClick={() => handleNav("/dashboard")}> <span><FaHome /></span> Home</li>
          <li onClick={() => handleNav("/library")}> <span><FaBook /></span> Library</li>
          <li onClick={() => handleNav("/addnewbook")}> <span><FaPlus /></span> Add a Book</li>
          <li onClick={() => handleNav("/quotes")}> <span><FaQuoteLeft /></span> Quotes</li>
          <li onClick={() => handleNav("/authors")}> <span><FaBookReader /></span> Authors</li>
        </ul>

        <div className={styles.mobileDivider} />

        <div className={styles.mobileProfile} onClick={() => handleNav("/myprofile")}>
          <FaUser />
          <span>My Profile</span>
        </div>
      </div>
    </>
  );
}