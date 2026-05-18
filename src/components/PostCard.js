import React from "react";
import { Link } from "react-router-dom";
import styles from "./PostCard.module.css";

export default function PostCard({ post }) {
  return (
    <article className={styles.card}>
      <Link to={`/category/${post.category}`} className={styles.category}>
        {post.category}
      </Link>
      <Link to={`/post/${post.id}`} className={styles.titleLink}>
        <h2 className={styles.title}>{post.title}</h2>
      </Link>
      <p className={styles.excerpt}>{post.excerpt}</p>
      <div className={styles.meta}>
        <span className={styles.author}>{post.author}</span>
        <span className={styles.dot}>·</span>
        <span className={styles.date}>{post.date}</span>
        <span className={styles.dot}>·</span>
        <span className={styles.readTime}>{post.readTime}</span>
      </div>
    </article>
  );
}
