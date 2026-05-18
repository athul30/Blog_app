import React from "react";
import { useParams, Link } from "react-router-dom";
import { posts } from "../data/posts";
import styles from "./BlogPost.module.css";

export default function BlogPost() {
  const { id } = useParams();
  const post = posts.find((p) => p.id === Number(id));

  if (!post) {
    return (
      <div className={styles.notFound}>
        <h2>Post not found</h2>
        <Link to="/" className={styles.backLink}>← Back to all posts</Link>
      </div>
    );
  }

  const currentIndex = posts.indexOf(post);
  const prevPost = posts[currentIndex - 1] || null;
  const nextPost = posts[currentIndex + 1] || null;

  return (
    <div className={styles.wrapper}>
      <Link to={`/category/${post.category}`} className={styles.backLink}>
        ← {post.category}
      </Link>

      <article className={styles.article}>
        <header className={styles.articleHeader}>
          <Link to={`/category/${post.category}`} className={styles.category}>
            {post.category}
          </Link>
          <h1 className={styles.title}>{post.title}</h1>
          <div className={styles.meta}>
            <span className={styles.author}>{post.author}</span>
            <span className={styles.dot}>·</span>
            <span>{post.date}</span>
            <span className={styles.dot}>·</span>
            <span>{post.readTime}</span>
          </div>
        </header>

        <div className={styles.divider} />

        <div className={styles.body}>
          {post.content.split("\n\n").map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </article>

      <nav className={styles.postNav}>
        <div className={styles.navItem}>
          {prevPost && (
            <Link to={`/post/${prevPost.id}`} className={styles.navLink}>
              <span className={styles.navLabel}>← Previous</span>
              <span className={styles.navTitle}>{prevPost.title}</span>
            </Link>
          )}
        </div>
        <div className={`${styles.navItem} ${styles.navRight}`}>
          {nextPost && (
            <Link to={`/post/${nextPost.id}`} className={styles.navLink}>
              <span className={styles.navLabel}>Next →</span>
              <span className={styles.navTitle}>{nextPost.title}</span>
            </Link>
          )}
        </div>
      </nav>
    </div>
  );
}
