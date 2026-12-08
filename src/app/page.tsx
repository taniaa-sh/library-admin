import SiteUrls from "@/utils/routs";
import { redirect } from "next/navigation";

export default function home() {
    redirect(SiteUrls.adminLogin);
}