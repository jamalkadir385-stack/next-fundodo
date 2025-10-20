"use client";
import React from "react";
import { useSearchParams } from "next/navigation";
import styles from "./feedback.module.css"; // إذا عندك CSS Module

export default function FeedbackContent() {
  const searchParams = useSearchParams();
  const name = searchParams.get("name") || "Guest";
  const feedback = searchParams.get("feedback") || "No feedback provided";

  return (
    <div className={styles.container}>
      <h1>Feedback Page</h1>
      <p>Name: {name}</p>
      <p>Feedback: {feedback}</p>
    </div>
  );
}
