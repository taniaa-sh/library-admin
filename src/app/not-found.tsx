"use client";

import { useEffect } from "react";
import SiteUrls from "@/utils/routs";
import { useRouter } from "next/navigation";

export default function NotFound() {
    const router = useRouter();

    useEffect(() => {
        router.replace(SiteUrls.adminNotFound);
    }, [router]);

    return null;
}