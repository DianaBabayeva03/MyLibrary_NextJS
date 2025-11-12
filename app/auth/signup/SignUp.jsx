"use client"; 

import styles from './SignUp.module.scss'

export default function SignUp(){
    return(
        <div className={styles.signUp}>
            <div className={styles.signUpContainer}>
                <div className={styles.signUpForm}>
                    <h1>SignUp</h1>
                </div>
                <div className={styles.signUpImg}>
                    {/* <img src="" alt="form image" /> */}
                </div>
            </div>
        </div>
    )
}