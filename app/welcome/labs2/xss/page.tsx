"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./xss.module.css";

export default function XSSLab() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !feedback) {
      alert("Please fill both fields!");
      return;
    }

    try {
      const res = await fetch("/api/labs2/L-xss", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, feedback }),
      });

      const data = await res.json();

      if (res.ok) {
        alert(data.message);

        // بعد التخزين، انتقل للصفحة feedback
        router.push(`/welcome/labs2/xss/feedback?name=${encodeURIComponent(name)}&feedback=${encodeURIComponent(feedback)}`);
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
      <h1 className={styles.title}>💥 XSS Lab</h1>
      <form className={styles.form} onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={styles.input}
        />
        <textarea
          placeholder="Your feedback"
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          className={styles.input}
        />
        <button type="submit" className={styles.button}>Send Feedback</button>
      </form>
    </div>
  );
}
