"use client";
import { useRouter } from "next/navigation";
import styles from "./welcome.module.css";

export default function Welcome() {
  const router = useRouter();

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>🎉 Welcome to Security Labs</h1>
      <p className={styles.description}>Select a lab to start learning:</p>
      <ul className={styles.labList}>
        <li>
          <button className={styles.labButton} onClick={() => router.push("welcome/labs2/xss")}>
            💥 XSS Lab
          </button>
        </li>
        <li>
          <button className={styles.labButton} onClick={() => router.push("welcome/labs2/osi")}>
            💻 OS Injection Lab
          </button>
        </li>
        <li>
          <button className={styles.labButton} onClick={() => router.push("welcome/labs/ssrf")}>
            🔗 SSRF Lab
          </button>
        </li>
        <li>
          <button className={styles.labButton} onClick={() => router.push("welcome/labs/http-smuggling")}>
            📦 HTTP Smuggling Lab
          </button>
        </li>
      </ul>
    </div>
  );
}
