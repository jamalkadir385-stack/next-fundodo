"use client";
import { useState } from "react";
import { useRouter } from "next/navigation"; // استيراد useRouter
import styles from "./signup.module.css";

export default function Signup() {
  const router = useRouter(); // تهيئة الروتر
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch("/api/sign-up",{
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        // ✅ يظهر alert
        alert("User registered successfully!");
        setFormData({ name: "", email: "", password: "" });

        // 🔹 الانتقال للصفحة الأخرى
        router.push("/welcome"); // ضع هنا رابط الصفحة التي تريد الانتقال إليها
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
      <h1 className={styles.title}>Sign Up</h1>
      <form className={styles.form} onSubmit={handleSubmit}>
        <input name="name" value={formData.name} onChange={handleChange} placeholder="Name" className={styles.input} />
        <input name="email" value={formData.email} onChange={handleChange} placeholder="Email" className={styles.input} />
        <input name="password" value={formData.password} onChange={handleChange} placeholder="Password" type="password" className={styles.input} />
        <button type="submit" className={styles.button}>Sign Up</button>
      </form>
    </div>
  );
}
