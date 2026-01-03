"use client"; 
import { LuBook } from "react-icons/lu";
import styles from "./Header.module.scss";
import { FaSearch } from "react-icons/fa";
import { FaUser } from "react-icons/fa6";

export default function Header(){
    return(
        <>
        <header className={styles.header}>
            <div className={styles.headerContainer}>
                <div className={styles.headerLogo}>
                    <LuBook className={styles.luBook} />
                    <h1>Readora</h1>
                </div>
                <nav className={styles.navBar}>
                    <ul>
                        <li><a href="">Əsas səhifə</a></li>
                        <li><a href="">Kitabxanam</a></li>
                        <li><a href="">Kitab Əlavə Et</a></li>
                    </ul>
                </nav>
                <div className={styles.profileBox}>
                    <div className={styles.searchInp}>
                        {/* <input type="text" name="search" id="search" placeholder="Search" /> */}
                        <FaSearch className={styles.searchIcon} />
                    </div>
                    <div className={styles.line}></div>
                    <div className={styles.myProfile}>
                        <span><FaUser /></span>
                        <h3>My Profile</h3>
                    </div>
                </div>
            </div>
        </header>
        </>
    )
}