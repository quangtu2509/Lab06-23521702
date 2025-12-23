// pages/blog/index.js
import Link from "next/link";
import path from "path";
import fs from "fs";

export default function BlogHome({ posts }) {
  return (
    <div className="container">
      {/* THÊM NÚT VỀ TRANG CHỦ TẠI ĐÂY */}
      <div style={{ marginBottom: "20px" }}>
        <Link href="/" className="btn" style={{ backgroundColor: "#666" }}>
          ← Về Trang chủ
        </Link>
      </div>

      <h1>Exercise 1: Dynamic Blog (SSG)</h1>

      <div className="grid">
        {posts.map((post) => (
          <Link
            href={`/blog/${post.id}`}
            key={post.id}
            style={{ textDecoration: "none" }}
          >
            <div className="card">
              <h3>{post.title}</h3>
              <p>Click để xem chi tiết</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

// getStaticProps chạy tại thời điểm build để lấy dữ liệu tĩnh [cite: 154, 328, 331]
export async function getStaticProps() {
  const filePath = path.join(process.cwd(), "data", "posts.json");
  const jsonData = fs.readFileSync(filePath);
  const posts = JSON.parse(jsonData);

  return {
    props: { posts },
  };
}
