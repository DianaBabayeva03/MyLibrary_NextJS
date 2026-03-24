"use client";
import ProtectedRoute from "@/components/ProtectedRoute";
import AddNewBook from "./AddNewBook";

export default function Page() {
    return (
        <ProtectedRoute>
            <AddNewBook />
        </ProtectedRoute>
    )
}