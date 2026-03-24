"use client";

import Quotes from "./Quotes";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function Page() {
    return(
        <ProtectedRoute> 
            <Quotes />
        </ProtectedRoute>
    )
}