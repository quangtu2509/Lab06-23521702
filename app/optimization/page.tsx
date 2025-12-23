// app/optimization/page.tsx
import Link from "next/link";
import Image from "next/image";
import { Roboto } from "next/font/google";

const roboto = Roboto({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export default function OptimizationPage() {
  return (
    <div className={`container ${roboto.className}`}>
      {/* Nút về Trang chủ */}
      <div style={{ marginBottom: "20px" }}>
        <Link href="/" className="btn" style={{ backgroundColor: "#666" }}>
          ← Về Trang chủ
        </Link>
      </div>

      <h1>Exercise 4: Optimization Comparison</h1>

      {/* TRƯỜNG HỢP 1: Dùng thẻ img thường (Sẽ gây Layout Shift) */}
      <div className="card" style={{ border: "2px solid red" }}>
        <h2>❌ Standard HTML Img (Bad CLS)</h2>
        <p>
          Khi tải lại trang (F5), bạn sẽ thấy khối này bị giật (nhảy) khi ảnh
          load xong.
        </p>
        {/* Không có width/height cụ thể, trình duyệt không biết chừa chỗ trước */}
        <img
          src="/hero.jpg"
          alt="Standard Img"
          style={{ width: "100%", display: "block" }}
        />
      </div>

      {/* TRƯỜNG HỢP 2: Dùng Next.js Image (Không Layout Shift) */}
      <div className="card" style={{ border: "2px solid green" }}>
        <h2>✅ Next.js Image Component (Good CLS)</h2>
        <p>Next.js giữ sẵn chỗ trống cho ảnh, giao diện không bị nhảy.</p>
        <div style={{ position: "relative", width: "100%", height: "400px" }}>
          <Image
            src="/hero.jpg"
            alt="Optimized Img"
            fill
            style={{ objectFit: "cover", borderRadius: "8px" }}
          />
        </div>
      </div>
    </div>
  );
}
