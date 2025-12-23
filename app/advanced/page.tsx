// app/advanced/page.tsx
import { revalidatePath } from "next/cache";
import Link from "next/link";

// --- SERVER ACTION (Logic chạy trên Server) ---
// Theo tài liệu: "define an async function acting on the server and pass it to the action prop of a form" [cite: 394]
async function createPost(formData: FormData) {
  "use server";
  // Directive bắt buộc để đánh dấu Server Action [cite: 398]

  // Lấy dữ liệu từ form
  const title = formData.get("title");

  // Giả lập lưu vào database (Console log sẽ hiện ở Terminal của server, không phải trình duyệt)
  console.log("✅ Server Action received title:", title);

  // Trong thực tế sẽ là: await db.posts.create({ title }); [cite: 402]

  // Làm mới cache để cập nhật giao diện
  revalidatePath("/advanced");
}

// --- CLIENT UI (Giao diện) ---
export default function AdvancedPage() {
  return (
    <div className="container">
      {/* Nút về Trang chủ */}
      <div style={{ marginBottom: "20px" }}>
        <Link href="/" className="btn" style={{ backgroundColor: "#666" }}>
          ← Về Trang chủ
        </Link>
      </div>

      <h1>Advanced Technology: React 19</h1>

      <div className="card">
        <h2>1. React Compiler Demo</h2>
        <p>
          Khi bạn đã bật <code>reactCompiler: true</code> trong config, Next.js
          sẽ tự động memoize các component này lúc build. Bạn không cần dùng{" "}
          [cite_start]<code>useMemo</code> thủ công nữa[cite: 388].
        </p>
      </div>

      <div className="card" style={{ marginTop: "20px" }}>
        <h2>2. Server Actions Demo </h2>
        <p>
          Form dưới đây gửi dữ liệu trực tiếp lên Server Function, không cần API
          Route.
        </p>
        [cite_start]
        {/* Form gọi trực tiếp Server Action qua prop action [cite: 410] */}
        <form
          action={createPost}
          style={{ display: "flex", gap: "10px", marginTop: "15px" }}
        >
          <input
            name="title"
            type="text"
            placeholder="Nhập nội dung test..."
            required
            style={{
              flex: 1,
              padding: "10px",
              borderRadius: "4px",
              border: "1px solid #ccc",
            }}
          />
          <button type="submit" className="btn">
            Gửi Server Action
          </button>
        </form>
      </div>
    </div>
  );
}
