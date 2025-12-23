// app/dashboard/layout.tsx
import Link from "next/link";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="layout-wrapper">
      <nav className="sidebar">
        <h2>Dashboard</h2>
        <ul style={{ listStyle: "none", padding: 0 }}>
          {/* Nút về Trang chủ chung (có đường kẻ ngăn cách) */}
          <li
            style={{
              marginBottom: "1rem",
              borderBottom: "1px solid #ddd",
              paddingBottom: "1rem",
            }}
          >
            <Link href="/" className="nav-link" style={{ fontWeight: "bold" }}>
              🏠 Về Trang chủ
            </Link>
          </li>

          {/* Các menu của Dashboard */}
          <li>
            <Link href="/dashboard" className="nav-link">
              Tổng quan
            </Link>
          </li>
          <li>
            <Link href="/dashboard/settings" className="nav-link">
              Cài đặt
            </Link>
          </li>
          <li>
            <Link href="/blog" className="nav-link">
              Link tới Blog (Ex1)
            </Link>
          </li>
        </ul>
      </nav>

      {/* Phần nội dung thay đổi (Page) */}
      <main className="main-content">{children}</main>
    </div>
  );
}
