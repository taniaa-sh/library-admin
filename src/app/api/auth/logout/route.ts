
import { NextResponse } from "next/server";

export async function GET(request: Request) {
    const response = NextResponse.redirect(
        new URL("/auth/login", request.url)
    );

    response.cookies.delete("admin_access_token");
    response.cookies.delete("admin_name");
    response.cookies.delete("admin_email");

    response.headers.set("Cache-Control", "no-store");

    return response;
}
