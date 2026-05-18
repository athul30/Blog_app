import React from "react";
import { Link, useParams } from "react-router-dom";
import { CATEGORIES } from "../data/posts";
import styles from "./CategoryFilter.module.css";

export default function CategoryFilter() {
  const { category } = useParams();
  const active = category || "All";

  return (
    <div className={styles.wrapper}>
      {CATEGORIES.map((cat) => {
        const to = cat === "All" ? "/" : `/category/${cat}`;
        const isActive = cat === active;
        return (
          <Link
            key={cat}
            to={to}
            className={`${styles.pill} ${isActive ? styles.pillActive : ""}`}
          >
            {cat}
          </Link>
        );
      })}
    </div>
  );
}
