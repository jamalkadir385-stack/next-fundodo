"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./ssrf.module.css";

export default function SSRFLab() {
  const router = useRouter();
  const [url, setUrl] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch("/api/labs/ssrf", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage(data.message);
        setTimeout(() => router.push("/welcome/labs/http-smuggling"), 1500); // الانتقال بعد نجاح الخطوة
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
      <h1 className={styles.title}>🔗 SSRF Lab</h1>
      <form className={styles.form} onSubmit={handleSubmit}>
        <input
          className={styles.input}
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Enter target URL"
        />
        <button className={styles.button} type="submit">
          Test
        </button>
      </form>
      {message && <p className={styles.message}>{message}</p>}
    </div>
  );
}
