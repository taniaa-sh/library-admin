
import { cookies } from "next/headers";
import { AxiosMethodEnum } from "@/utils/type";
import AdminTableClient from "./_components/AdminTableClient";
import { fetchData } from "@/utils/utils";
import { Axios_Route } from "@/utils/axiosRoutes";

interface User {
    _id: string;
    email: string;
    fullName: string;
    createdAt: string;
    updatedAt: string;
}

interface AdminResponse {
    success: boolean;
    admins: User[];
    total: number;
}

type AdminRole = "ADMIN" | "SUPER_ADMIN";

const fetchAdmins = async (): Promise<User[]> => {
    const cookieStore = await cookies();
    const token = cookieStore.get("admin_access_token")?.value;

    if (!token) {
        throw new Error("Admin token not found");
    }

    const result = await fetchData<undefined, AdminResponse>({
        baseUrl: process.env.NEXT_PUBLIC_BASE_URL!,
        apiRoute: Axios_Route.allAdmin,
        method: AxiosMethodEnum.get,
        token,
    });

    return result?.admins ?? [];
};

const getAdminRole = async (): Promise<AdminRole> => {
    const cookieStore = await cookies();
    const token = cookieStore.get("admin_access_token")?.value;

    if (!token) return "ADMIN";

    try {
        const payload = JSON.parse(
            Buffer.from(token.split(".")[1], "base64url").toString()
        );

        return payload.role === "SUPER_ADMIN"
            ? "SUPER_ADMIN"
            : "ADMIN";
    } catch {
        return "ADMIN";
    }
};

const AllAdminsPage = async () => {
    const [data, currentAdminRole] = await Promise.all([
        fetchAdmins(),
        getAdminRole(),
    ]);

    return (
        <div className="bg-light-300 dark:bg-dark-900 px-8 py-10 !mt-[130px] md:!mt-[70px] w-full min-h-dvh">
            <div className="flex flex-col gap-6 bg-white dark:bg-dark-900 py-6 px-5 rounded-lg min-h-dvh">
                <p className="font-medium text-md md:text-xl text-gray-900 dark:text-white">
                    All Admins
                </p>

                <AdminTableClient
                    data={data}
                    currentAdminRole={currentAdminRole}
                />
            </div>
        </div>
    );
};

export default AllAdminsPage;
