import { Navigate } from "react-router-dom";

function AdminRoute({ children }) {
  const role = localStorage.getItem("role");

  if (role !== "admin") {
    return <h2>Access Denied</h2>;
  }

  return children;
}

export default AdminRoute;