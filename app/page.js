// "use client";

// import { useEffect, useState } from "react";
// import AuthChoose from "./auth/AuthChoose";
// import Dashboard from "./dashboard/Dashboard";

// export default function Home() {
//   const [isLoggedIn, setIsLoggedIn] = useState(null);

//   useEffect(() => {
//     const token = localStorage.getItem("user");
//     setIsLoggedIn(!!token);
//   }, []);

//   if (isLoggedIn === null) return null;

//   return isLoggedIn ? <Dashboard /> : <AuthChoose />;
// }

"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import AuthChoose from "./auth/AuthChoose";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user") || "null");
    if (user) {
      router.replace("/dashboard"); // avtomatik dashboard-a yönləndir
    }
  }, []);

  return <AuthChoose />; // əgər user yoxdursa login seçimi göstər
}