import React from "react";
import { Outlet, Link } from "react-router-dom";
import { CATEGORIES } from "../data/posts";
import styles from "./Layout.module.css";

export default function Layout() {
  return (
    <div className={styles.root}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link to="/" className={styles.logo}>
            The&nbsp;Blog
          </Link>
          <nav className={styles.nav}>
            <Link to="/" className={styles.navLink}>All Posts</Link>
            <Link to="/category/Technology" className={styles.navLink}>Technology</Link>
            <Link to="/category/Design" className={styles.navLink}>Design</Link>
            <Link to="/category/Science" className={styles.navLink}>Science</Link>
          </nav>
        </div>
      </header>

      <main className={styles.main}>
        <Outlet />
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span>© 2024 The Blog</span>
          <span>Built with React Router v6</span>
        </div>
      </footer>
    </div>
  );
}
