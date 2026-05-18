import React from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import BlogList from "./pages/BlogList";
import BlogPost from "./pages/BlogPost";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<BlogList />} />
        <Route path="category/:category" element={<BlogList />} />
        <Route path="post/:id" element={<BlogPost />} />
      </Route>
    </Routes>
  );
}
