"use client"; // مهم جدًا لتشغيل useSearchParams في Client Component
import React, { Suspense } from "react";
import FeedbackContent from "./FeedbackContent";

export default function FeedbackPageWrapper() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <FeedbackContent />
    </Suspense>
  );
}
