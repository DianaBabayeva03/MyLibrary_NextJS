"use client";
import { FaRegStar, FaStar, FaStarHalfAlt } from "react-icons/fa";
import styles from './StarRating.module.scss';

export default function StarRating({rating}) {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
    if (rating >= i) {
      stars.push(<FaStar key={i} color="#FFD700" />);
    } else if (rating >= i - 0.5) {
      stars.push(<FaStarHalfAlt key={i} color="#FFD700" />);
    } else {
      stars.push(<FaRegStar key={i} color="#CCCC" />);
    }
  }

  return (
    <div className={styles.starsBox}>
        {stars}
    </div>
  )
}