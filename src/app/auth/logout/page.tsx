
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function Logout() {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("admin_access_token")?.value;

    try {
        if (accessToken) {
            await fetch(
                `${process.env.NEXT_PUBLIC_BASE_URL}/api/adminAuth/logout`,
                {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${accessToken}`,
                    },
                    cache: "no-store",
                }
            );
        }
    } catch (error) {
        console.error("Backend logout failed:", error);
    }

    redirect("/api/auth/logout");
}