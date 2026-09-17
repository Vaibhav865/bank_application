import { Navigate, Outlet } from "react-router-dom";

function RoleProtectedRoute({ allowedRoles }) {

    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    // Not logged in
    if (!token) {
        return <Navigate to="/" replace />;
    }

    // Logged in but wrong role
    if (!allowedRoles.includes(role)) {
        return <Navigate to="/dashboard" replace />;
    }

    return <Outlet />;
}

export default RoleProtectedRoute;