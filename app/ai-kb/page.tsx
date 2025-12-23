// app/ai-kb/page.tsx
"use client";

import { useState } from "react";
import Link from "next/link";

export default function AIKnowledgeBase() {
  const [query, setQuery] = useState("");
  const [answer, setAnswer] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);

  // Giả lập Server Action + Streaming UI
  const handleAskAI = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsStreaming(true);
    setAnswer("");

    // Giả lập độ trễ mạng và streaming từng chữ cái
    const mockResponse = `Dựa trên tài liệu Lab 6: Next.js cung cấp các chiến lược render như SSR, SSG và ISR. 
    Đối với câu hỏi "${query}" của bạn, tôi khuyên bạn nên sử dụng App Router để tận dụng React Server Components.`;

    const chars = mockResponse.split("");

    // Hiệu ứng đánh máy (Streaming simulation)
    let i = 0;
    const interval = setInterval(() => {
      if (i >= chars.length) {
        clearInterval(interval);
        setIsStreaming(false);
        return;
      }
      setAnswer((prev) => prev + chars[i]);
      i++;
    }, 30); // Tốc độ xuất hiện chữ
  };

  return (
    <div className="container">
      {/* Nút về Trang chủ */}
      <div style={{ marginBottom: "20px" }}>
        <Link href="/" className="btn" style={{ backgroundColor: "#666" }}>
          ← Về Trang chủ
        </Link>
      </div>

      <header style={{ marginBottom: "2rem", textAlign: "center" }}>
        <h1>AI Knowledge Base 🤖</h1>
        <p>Hệ thống tài liệu thông minh (Mô phỏng RAG & Streaming)</p>
      </header>

      <div className="grid">
        {/* Phần hiển thị tài liệu tĩnh (Hybrid Rendering) */}
        <div className="card">
          <h3>📚 Tài liệu gốc</h3>
          <ul style={{ paddingLeft: "20px" }}>
            <li>
              <strong>SSR:</strong> Render on request.
            </li>
            <li>
              <strong>SSG:</strong> Render at build time.
            </li>
            <li>
              <strong>ISR:</strong> Update static content after deploy.
            </li>
            <li>
              <strong>App Router:</strong> Uses Server Components.
            </li>
          </ul>
        </div>

        {/* Phần Ask AI Widget */}
        <div className="card" style={{ border: "2px solid var(--primary)" }}>
          <h3>Hỏi AI về tài liệu</h3>
          <form onSubmit={handleAskAI}>
            <input
              type="text"
              placeholder="Ví dụ: Khi nào nên dùng SSR?"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                marginBottom: "10px",
                borderRadius: "4px",
                border: "1px solid #ddd",
                color: "#000", // Đảm bảo chữ trong ô input cũng màu đen
              }}
            />
            <button type="submit" className="btn" disabled={isStreaming}>
              {isStreaming ? "Đang suy nghĩ..." : "Gửi câu hỏi"}
            </button>
          </form>

          {answer && (
            <div
              style={{
                marginTop: "15px",
                padding: "10px",
                background: "#f0f5ff",
                borderRadius: "4px",
                border: "1px solid #d9e2ff",
              }}
            >
              {/* Đã thêm color: "black" ở đây */}
              <strong style={{ color: "black" }}>AI trả lời:</strong>
              <p
                style={{
                  whiteSpace: "pre-wrap",
                  color: "black",
                  marginTop: "5px",
                }}
              >
                {answer}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
