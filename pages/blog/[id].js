// pages/blog/[id].js
import path from "path";
import fs from "fs";
import Link from "next/link";

export default function BlogPost({ post }) {
  if (!post) return <div className="container">Loading...</div>;

  return (
    <div className="container">
      {/* CẬP NHẬT PHẦN ĐIỀU HƯỚNG */}
      <div style={{ marginBottom: "20px", display: "flex", gap: "10px" }}>
        <Link href="/" className="btn" style={{ backgroundColor: "#666" }}>
          🏠 Trang chủ
        </Link>
        <Link href="/blog" className="btn">
          Danh sách Blog
        </Link>
      </div>
      <div className="card">
        <h1>{post.title}</h1>
        <p>{post.content}</p>
        <small>Post ID: {post.id}</small>
      </div>
    </div>
  );
}

// Định nghĩa các đường dẫn cần tạo tĩnh [cite: 172]
export async function getStaticPaths() {
  const filePath = path.join(process.cwd(), "data", "posts.json");
  const posts = JSON.parse(fs.readFileSync(filePath));

  const paths = posts.map((post) => ({
    params: { id: post.id },
  }));

  return {
    paths,
    fallback: true, // Challenge: set true để test fallback [cite: 332]
  };
}

export async function getStaticProps({ params }) {
  const filePath = path.join(process.cwd(), "data", "posts.json");
  const posts = JSON.parse(fs.readFileSync(filePath));
  const post = posts.find((p) => p.id === params.id);

  if (!post) return { notFound: true };

  return {
    props: { post },
    revalidate: 10, // ISR support
  };
}
