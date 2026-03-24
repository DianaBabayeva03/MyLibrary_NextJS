// import { NextResponse } from "next/server";

// export function middleware(request) {
//     const token = request.cookies.get("jwt")?.value;
//     const protectedRoutes = [
//         "/dashboard",
//         "/library",
//         "/quotes",
//         "/myprofile",
//         // "/bookdetails",
//         "/addnewbook",
//         "/addnewquote",
//     ];
//     const isProtected = protectedRoutes.some((route) => request.nextUrl.pathname.startsWith(route));

//     if(isProtected && !token) {
//         return NextResponse.redirect(new URL("/auth/signin", request.url));
//     };

//     return NextResponse.next();
// }

// // burani duzelt!!! 