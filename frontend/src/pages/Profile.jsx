import Layout from "../components/Layout";
import ProtectedRoute from "../components/ProtectedRoute";

export default function Profile() {
  const email = localStorage.getItem("email"); // Or fetch via API

  return (
    <ProtectedRoute>
      <Layout>
        <h1 className="text-xl font-bold">Profile</h1>
        <p>Email: {email || "test@test.com"}</p>
      </Layout>
    </ProtectedRoute>
  );
}
