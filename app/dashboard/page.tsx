// app/dashboard/page.tsx
import ThemeToggle from "@/components/ThemeToggle";

// Giả lập lấy dữ liệu API server-side
async function getUserProfile() {
  // Simulate delay [cite: 337]
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return {
    name: "Sinh viên Lab 6",
    role: "Admin",
    email: "student@university.edu.vn",
  };
}

export default async function DashboardPage() {
  const user = await getUserProfile(); // Fetch trên server

  return (
    <div id="dashboard-panel" className="card" style={{ minHeight: "300px" }}>
      <h1>Exercise 2: Hybrid Rendering</h1>
      <div
        style={{ padding: "1rem", border: "1px dashed #ccc", margin: "1rem 0" }}
      >
        <h3>User Profile (Server Side Data)</h3>
        <p>
          <strong>Name:</strong> {user.name}
        </p>
        <p>
          <strong>Role:</strong> {user.role}
        </p>
        <p>
          <strong>Email:</strong> {user.email}
        </p>
      </div>

      <div style={{ padding: "1rem", border: "1px dashed #ccc" }}>
        <h3>Settings (Client Side Interactivity)</h3>
        <ThemeToggle />
      </div>
    </div>
  );
}
