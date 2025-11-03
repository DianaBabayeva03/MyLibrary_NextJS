"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
// import logo from "@/public/logoLib2.jpeg";

export default function AuthChoose() {
  const router = useRouter();

  return (
    <div className="w-full min-h-screen bg-[#F7F2EC] flex justify-center items-center font-nunito">
      <div className="w-[85%] h-full flex flex-col justify-between items-center">
        {/* Header */}
        <div className="w-full flex justify-start items-center py-2">
          <div className="flex items-center gap-2 w-[150px] h-[50px]">
            {/* <Image src={logo} alt="ReadNest Logo" width={50} height={50} className="object-cover" /> */}
            <h1 className="text-[20px] font-bold">ReadNest</h1>
          </div>
        </div>

        {/* Main */}
        <div className="w-full flex justify-center items-center">
          <div className="flex flex-col items-center gap-4 py-10 w-1/2">
            <h1 className="text-[#4B3621] font-merriweather text-[42px] font-bold italic">
              Welcome to ReadNest
            </h1>

            <button
              onClick={() => router.push("auth/signin")}
              className="w-[300px] py-2 rounded border-2 border-[#4B3621] bg-[#A67C5294] text-black text-[16px] transition hover:bg-[#4B3621] hover:text-white"
            >
              Continue to login
            </button>

            <span className="text-[15px] flex items-center gap-2">
              — OR —
            </span>

            <button
              onClick={() => router.push("auth/signup")}
              className="w-[300px] py-2 rounded border-2 border-[#4B3621] bg-[#A67C5294] text-black text-[16px] transition hover:bg-[#4B3621] hover:text-white"
            >
              Sign Up
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="w-full flex justify-end items-center py-2">
          <p className="text-[15px]">© 2025 ReadNest. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}
