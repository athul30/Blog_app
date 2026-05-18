import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { posts } from "../data/posts";
import PostCard from "../components/PostCard";
import CategoryFilter from "../components/CategoryFilter";
import Pagination from "../components/Pagination";
import styles from "./BlogList.module.css";

const POSTS_PER_PAGE = 4;

export default function BlogList() {
  const { category } = useParams();
  const [currentPage, setCurrentPage] = useState(1);

  // Reset page when category changes
  useEffect(() => {
    setCurrentPage(1);
  }, [category]);

  const filtered = category
    ? posts.filter((p) => p.category === category)
    : posts;

  const totalPages = Math.ceil(filtered.length / POSTS_PER_PAGE);
  const start = (currentPage - 1) * POSTS_PER_PAGE;
  const paginated = filtered.slice(start, start + POSTS_PER_PAGE);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div>
      <div className={styles.header}>
        <h1 className={styles.heading}>
          {category ? category : "All Posts"}
        </h1>
        <p className={styles.count}>
          {filtered.length} {filtered.length === 1 ? "post" : "posts"}
        </p>
      </div>

      <CategoryFilter />

      {paginated.length === 0 ? (
        <div className={styles.empty}>
          <p>No posts in this category.</p>
        </div>
      ) : (
        <div className={styles.list}>
          {paginated.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </div>
  );
}
