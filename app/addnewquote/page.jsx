"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import AddQuote from "./AddQuote";

export default function Page() {
    return (
        <ProtectedRoute>
            <AddQuote />
        </ProtectedRoute>
    )
}