import { Navigate } from "react-router-dom";
import { getToken, getUserRole } from "../utils/auth";

const AdminRoute = ({ children }) => {
    const token = getToken();
    const role = getUserRole();

    if (!token) return <Navigate to="/admin/login" />;
    if (role !== "admin") return <Navigate to="/" />;

    return children;
};

export default AdminRoute;
