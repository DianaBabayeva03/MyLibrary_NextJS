import { NextResponse } from "next/server";

export function middleware(request) {
    const token = request.cookies.get("jwt")?.value;
    const protectedRoutes = [
        "/dashboard",
        "/library",
        "/quotes",
        "/myprofile",
        // "/bookdetails",
        "/addnewbook",
        "/addnewquote",
    ];
    const isProtected = protectedRoutes.some((route) => request.nextUrl.pathname.startsWith(route));
    
    // Temporary debug: Add a header to inspect token presence
    const response = NextResponse.next();
    response.headers.set("X-Debug-Token", token ? "present" : "missing");

    if (isProtected && !token) {
        return NextResponse.redirect(new URL("/auth/signin", request.url));
    };

    return response;
}
