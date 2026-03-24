"use client"

import ProtectedRoute from "@/components/ProtectedRoute"
import Library from "./Library"

export default function Page() {
   return(
    <ProtectedRoute>
        <Library />
    </ProtectedRoute>
   ) 
}