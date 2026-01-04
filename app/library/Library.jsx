"use client";
import { FaSearch} from "react-icons/fa";
import { IoIosArrowDown } from "react-icons/io";
import styles from "./Library.module.scss";
import StarRating from "@/components/ui/rating/StarRating";
import { useState } from "react";

export default function Library() {

    //rating hissesini fix ele
  const books = [
    {
      id: 1,
      title: "The Hobbit",
      author: "J.R.R. Tolkien",
      cover: "https://m.media-amazon.com/images/I/81uEDUfKBZL.jpg",
      genre: "Fantasy",
      read: true,
      addedAt: "2026-01-01",
      rating: 4.5, 
    },
    {
      id: 2,
      title: "Dune",
      author: "Frank Herbert",
      cover:
        "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1555447414i/44767458.jpg",
      genre: "Science Fiction",
      read: true,
      addedAt: "2026-01-02",
      rating: 3.5,
    },
    {
      id: 3,
      title: "Pride and Prejudice",
      author: "Jane Austen",
      cover: "https://images.penguinrandomhouse.com/cover/9780593622452",
      genre: "Romance",
      read: false,
      addedAt: "2026-01-03",
      rating: 5,
    },
    {
      id: 4,
      title: "1984",
      author: "George Orwell",
      cover:
        "https://i.dr.com.tr/cache/500x400-0/originals/0001904165001-1.jpg",
      genre: "Dystopian",
      read: false,
      addedAt: "2026-01-04",
      rating: 4,
    },
    {
      id: 5,
      title: "Harry Potter",
      author: "J.K. Rowling",
      cover:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3TO70YgJzFlvu80yyvff78mDUESHFYolpRw&s",
      genre: "Fantasy",
      read: true,
      addedAt: "2026-01-05",
      rating: 4.5,
    },
    {
      id: 6,
      title: "The Martian",
      author: "Andy Weir",
      cover:
        "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1413706054i/18007564.jpg",
      genre: "Science Fiction",
      read: false,
      addedAt: "2026-01-06",
      rating: 2.5,
    },
    {
      id: 7,
      title: "Amok",
      author: "Stefan Zweig",
      cover:
        "https://m.media-amazon.com/images/I/91impn9PpTL._UF1000,1000_QL80_.jpg",
      genre: "Psychological Fiction",
      read: true,
      addedAt: "2026-01-07",
      rating: 3,
    },
    {
      id: 8,
      title: "The Psychiatrist",
      author: "Wulf Dorn",
      cover:
        "https://m.media-amazon.com/images/I/61z7mkVvItL._AC_UF1000,1000_QL80_.jpg",
      genre: "Psychological Thriller",
      read: false,
      addedAt: "2026-01-08",
      rating: 5,
    },
  ];

  const [search, setSearch] = useState("");
  const [sortType, setSortType] = useState("");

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
      item.title.toLowerCase().includes(book) || item.author.toLowerCase().includes(book) || item.genre.toLowerCase().includes(book)
    )
  })
  .sort((a,b) => {
    if(sortType === "new"){
      return new Date(b.addedAt) - new Date(a.addedAt)
    } else if(sortType === "old"){
      return new Date(a.addedAt) - new Date(b.addedAt)
    }
    return 0
  })
  

  return (
    <>
      <main className={styles.libraryContent}>
        <div className={styles.libraryContentContainer}>
          <h1>Mənim Kitabxanam</h1>
          <div className={styles.libraryFilters}>
            <div className={styles.librarySearchBox}>
              <span>
                <FaSearch />
              </span>
              <input
                type="text"
                name=""
                value={search}
                onChange={handleSearch}
                placeholder="Kitab adı, müəllif və ya janr üzrə axtarış..."
              />
            </div>
            <div className={styles.librarySortBox}>
              <select name="" id="" value={sortType} onChange={handleSorted} >
                <option value="new">Siralama: en son elave olunanlar</option>
                <option value="old">Siralama: en 1ci elave olunanlar</option>
              </select>
              <span>
                <IoIosArrowDown />
              </span>
            </div>
          </div>
          
          <div className={styles.libraryBooksCards}>
            {searchSortData.map((book) => {
              const starValue = book.rating / 2;

              return (
                <div key={book.id} className={styles.libraryBookCard}>
                  <div className={styles.bookImg}>
                    <img src={book.cover} alt={book.title} />
                  </div>

                  <div className={styles.bookText}>
                    <h3>{book.title}</h3>
                    <h4>{book.author}</h4>

                    <div className={styles.bookRaiting}>
                      <StarRating rating={book.rating} />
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
