import ProtectedRoute from "@/components/ProtectedRoute";
import Dashboard from "./Dashboard";

export default function Page() {
    return (
        <ProtectedRoute>
            <Dashboard />
        </ProtectedRoute>
    )
}