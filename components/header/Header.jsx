"use client"; 
import { LuBook } from "react-icons/lu";
import styles from "./Header.module.scss";
import { FaSearch } from "react-icons/fa";
import { FaBahtSign, FaUser } from "react-icons/fa6";
import { useRouter } from "next/navigation";

export default function Header(){
    const router = useRouter();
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
                        <li onClick={()=> router.push("/dashboard")}>Home</li>
                        <li onClick={() => router.push("/library")}>Library</li>
                        <li onClick={()=> router.push("/addnewbook")}>Add a Book</li>
                        {/* quotes sehifesine router qoy ve page-i ishle */}
                        <li>Quotes</li> 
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
                        <h3 onClick={()=> router.push("./myprofile")}>My Profile</h3>
                    </div>
                </div>
            </div>
        </header>
        </>
    )
}