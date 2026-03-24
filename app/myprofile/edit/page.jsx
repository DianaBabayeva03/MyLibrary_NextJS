import ProtectedRoute from "@/components/ProtectedRoute";
import EditProfile from "./EditProfile";

export default function Page() {
    return (
        <ProtectedRoute>
            <EditProfile/>
        </ProtectedRoute>
    )
}