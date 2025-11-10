import { Navigate, Outlet } from "react-router-dom";
import { tokenstore } from "./tokenstore";

export default function ProtectedRoute({ redirectTo = "/login" }) {
    const token = tokenstore.get();
    
    if (!token) {
        return <Navigate to={redirectTo} replace />;
    }

    return <Outlet />;
}
