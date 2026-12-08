import type { Metadata } from "next";
import { cookies } from "next/headers";
import ProgressBar from "@/components/ProgressBar";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import AdminSidebar from "./_components/AdminSidebar";
import AdminHeader from "./_components/AdminHeader";

export const metadata: Metadata = {
    title: "Library App Admin",
    description: "an university app admin",
    icons: {
        icon: "./favicon.ico",
    }
};

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const cookieStore = await cookies();
    const adminName = cookieStore.get("admin_name")?.value || "";
    const adminEmail = cookieStore.get("admin_email")?.value || "";

    return (
        <html lang="en">
            <body className="min-h-dvh bg-white dark:bg-[#0d1b3b] transition-colors admin">
                <div className="mx-auto">
                    <ProgressBar />
                    <ScrollProgressBar />
                    <div className="flex gap-10">
                        <AdminSidebar
                            adminName={adminName}
                            adminEmail={adminEmail}
                        />
                        <div className="flex flex-col gap-20 w-full lg:!ml-[280px]">
                            <AdminHeader
                                adminName={adminName}
                                adminEmail={adminEmail}
                            />
                            {children}
                        </div>
                    </div>
                </div>
            </body>
        </html>
    );
}