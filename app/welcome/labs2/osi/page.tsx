"use client";
import { useState } from "react";
import styles from "./osi.module.css";

export default function OSILab() {
  const [comment, setComment] = useState("");
  const [search, setSearch] = useState("");
  const [result, setResult] = useState("");

  // إرسال التعليق (POST)
  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment) {
      alert("Please enter a comment");
      return;
    }

    try {
      const res = await fetch("/api/labs2/L-osi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ comment }),
      });

      const data = await res.json();
      if (res.ok) {
        setResult(data.message);
        setComment("");
      } else {
        alert(data.message);
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  // البحث عن تعليق (GET)
  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!search) return;

    try {
      const res = await fetch(`/api/labs2/L-osi?q=${encodeURIComponent(search)}`);
      const data = await res.json();
      if (res.ok) {
        setResult(data.result || "No results found");
      } else {
        alert(data.message);
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>💻 OS Injection Lab</h1>

      <form className={styles.form} onSubmit={handleCommentSubmit}>
        <input
          type="text"
          placeholder="Post a comment"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className={styles.input}
        />
        <button type="submit" className={styles.button}>Submit Comment</button>
      </form>

      <form className={styles.form} onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search comments"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={styles.input}
        />
        <button type="submit" className={styles.button}>Search</button>
      </form>

      {result && (
        <div className={styles.result}>
          <h2>Result:</h2>
          <pre>{result}</pre>
        </div>
      )}
    </div>
  );
}
