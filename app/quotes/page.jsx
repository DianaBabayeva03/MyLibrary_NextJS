"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import Quotes from "./Quotes";

export default function Page() {
    return(
        <ProtectedRoute> 
            <Quotes />
        </ProtectedRoute>
    )
}