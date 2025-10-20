"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./http.module.css";

export default function HttpSmugglingLab() {
  const router = useRouter();
  const [payload, setPayload] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch("/api/labs/http-smuggling", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ payload }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage(data.message);
        // يمكنك الانتقال للتحدي التالي هنا إذا أردت
      } else {
        setMessage(data.message);
      }
    } catch (err) {
      console.error(err);
      setMessage("Server error");
    }
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>📦 HTTP Smuggling Lab</h1>
      <form className={styles.form} onSubmit={handleSubmit}>
        <input
          className={styles.input}
          value={payload}
          onChange={(e) => setPayload(e.target.value)}
          placeholder="Enter HTTP payload"
        />
        <button className={styles.button} type="submit">
          Test
        </button>
      </form>
      {message && <p className={styles.message}>{message}</p>}
    </div>
  );
}
