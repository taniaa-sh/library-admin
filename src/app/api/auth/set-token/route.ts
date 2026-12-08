import { NextRequest, NextResponse } from "next/server";
import { Axios_Route } from "@/utils/axiosRoutes";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();

        const response = await fetch(
            `${process.env.NEXT_PUBLIC_BASE_URL}${Axios_Route.adminLogin}`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(body),
                cache: "no-store",
            }
        );

        const data = await response.json();

        if (!response.ok) {
            return NextResponse.json(data, {
                status: response.status,
            });
        }

        if (!data.accessToken) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Access token not received",
                },
                { status: 502 }
            );
        }

        const res = NextResponse.json({
            success: true,
            message: data.message,
            admin: data.admin,
        });

        res.cookies.set("admin_access_token", data.accessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 60,
        });

        res.cookies.set("admin_name", data.admin.fullName, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 60,
        });

        res.cookies.set("admin_email", data.admin.email, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 60,
        });

        return res;

    } catch (error) {
        console.error("Admin login error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Internal Server Error",
            },
            { status: 500 }
        );
    }
}