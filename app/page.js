// import AuthChoose from "./auth/AuthChoose";

// export default function Home() {
//   return <AuthChoose/>;
// }
"use client";

import { useEffect, useState } from "react";
import AuthChoose from "./auth/AuthChoose";
import Dashboard from "./dashboard/Dashboard";

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("user");
    setIsLoggedIn(!!token);
  }, []);

  if (isLoggedIn === null) return null;

  return isLoggedIn ? <Dashboard /> : <AuthChoose />;
}
