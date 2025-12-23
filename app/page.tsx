import Link from "next/link";

export default function Home() {
  return (
    <main className="container">
      <div style={{ textAlign: "center", padding: "3rem 0" }}>
        <h1 style={{ fontSize: "2.5rem", color: "var(--primary)" }}>
          Báo cáo Lab 6: Advanced Next.js
        </h1>
        <p style={{ color: "#666" }}>
          Tổng hợp bài tập thực hành về Routing, Rendering, Optimization và
          React 19
        </p>
      </div>

      <div className="grid">
        {/* Exercise 1 */}
        <div className="card">
          <h3>Exercise 1: Dynamic Blog</h3>
          <p>
            <strong>Công nghệ:</strong> Pages Router, SSG, getStaticProps.
          </p>
          <p style={{ fontSize: "0.9rem", color: "#666" }}>
            Hệ thống blog tĩnh với tính năng tạo trang động.
          </p>
          <Link href="/blog" className="btn">
            Truy cập Ex 1
          </Link>
        </div>

        {/* Exercise 2 */}
        <div className="card">
          <h3>Exercise 2: Dashboard</h3>
          <p>
            <strong>Công nghệ:</strong> App Router, Server/Client Components.
          </p>
          <p style={{ fontSize: "0.9rem", color: "#666" }}>
            Giao diện Dashboard kết hợp dữ liệu server và tương tác client.
          </p>
          <Link href="/dashboard" className="btn">
            Truy cập Ex 2
          </Link>
        </div>

        {/* Exercise 3 */}
        <div className="card" style={{ borderLeft: "4px solid #f5a623" }}>
          <h3>Exercise 3: Secure API</h3>
          <p>
            <strong>Công nghệ:</strong> API Routes, Middleware.
          </p>
          <p style={{ fontSize: "0.9rem", color: "#666" }}>
            Endpoint bảo mật.{" "}
            <em>(Lưu ý: Click trực tiếp sẽ báo lỗi 401 nếu không có Header)</em>
            .
          </p>
          <Link href="/api/secret" className="btn" target="_blank">
            Test Link API
          </Link>
        </div>

        {/* Exercise 4 */}
        <div className="card">
          <h3>Exercise 4: Optimization</h3>
          <p>
            <strong>Công nghệ:</strong> Next/Image, Next/Font.
          </p>
          <p style={{ fontSize: "0.9rem", color: "#666" }}>
            So sánh hiệu năng render ảnh và font chữ, tránh Layout Shift.
          </p>
          <Link href="/optimization" className="btn">
            Truy cập Ex 4
          </Link>
        </div>

        {/* Small Project */}
        <div className="card" style={{ borderLeft: "4px solid #7928ca" }}>
          <h3>Small Project: AI KB</h3>
          <p>
            <strong>Công nghệ:</strong> Streaming UI, Mock RAG.
          </p>
          <p style={{ fontSize: "0.9rem", color: "#666" }}>
            Giao diện hỏi đáp tài liệu thông minh mô phỏng AI.
          </p>
          <Link href="/ai-kb" className="btn">
            Vào Project AI
          </Link>
        </div>

        {/* Advanced */}
        <div className="card" style={{ borderLeft: "4px solid #ff0080" }}>
          <h3>Advanced: React 19</h3>
          <p>
            <strong>Công nghệ:</strong> React Compiler, Server Actions.
          </p>
          <p style={{ fontSize: "0.9rem", color: "#666" }}>
            Demo công nghệ mới nhất: Tự động tối ưu và Form Action.
          </p>
          <Link href="/advanced" className="btn">
            Xem Demo React 19
          </Link>
        </div>
      </div>

      <footer
        style={{
          marginTop: "3rem",
          textAlign: "center",
          fontSize: "0.8rem",
          color: "#999",
        }}
      >
        Lab 6 - Advanced Next.js Framework Architecture
      </footer>
    </main>
  );
}
