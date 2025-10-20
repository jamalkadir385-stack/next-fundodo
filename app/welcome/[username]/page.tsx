"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation"; // <--- هنا
import styles from "./welcome.module.css";

export default function WelcomeUser() {
  const params = useParams(); // <--- params.username الآن متاح
  const [userCookie, setUserCookie] = useState("Guest");

  useEffect(() => {
    const cookieValue = document.cookie
      .split("; ")
      .find((row) => row.startsWith("user="))
      ?.split("=")[1];
    if (cookieValue) setUserCookie(cookieValue);
  }, []);

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>🎉 Welcome {params.username}!</h1>
      <p>Cookie stored: {userCookie}</p>
      <p>Use this page to try IDOR labs.</p>
    </div>
  );
}
