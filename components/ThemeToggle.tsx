// components/ThemeToggle.tsx
"use client"; // Đánh dấu Client Component [cite: 225]

import { useState } from "react";

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    setIsDark(!isDark);
    // Logic giả lập đổi màu nền của dashboard panel
    const dashboard = document.getElementById("dashboard-panel");
    if (dashboard) {
      dashboard.style.backgroundColor = isDark ? "#fff" : "#333";
      dashboard.style.color = isDark ? "#333" : "#fff";
    }
  };

  return (
    <button onClick={toggleTheme} className="btn" style={{ marginTop: "1rem" }}>
      Chế độ: {isDark ? "Tối" : "Sáng"}
    </button>
  );
}
