import ProtectedRoute from "@/components/ProtectedRoute";
import MyProfile from "./MyProfile";

export default function Page() {
    return(
        <ProtectedRoute>
            <MyProfile />
        </ProtectedRoute>
    )
}