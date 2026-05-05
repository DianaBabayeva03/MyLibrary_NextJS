"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import AuthChoose from "./auth/AuthChoose";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user") || "null");
    if (user) {
      router.replace("/dashboard");
    }
  }, []);

  return <AuthChoose />;
}