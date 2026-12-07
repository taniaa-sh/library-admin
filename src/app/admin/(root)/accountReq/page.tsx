
import { cookies } from "next/headers";
import AccountRwqTableClient from "./_components/AccountRwqTableClient";
import { AxiosMethodEnum } from "@/utils/type";
import { fetchData } from "@/utils/utils";
import { Axios_Route } from "@/utils/axiosRoutes";

interface AdminRequest {
    _id: string;
    fullName: string;
    email: string;
    status: "PENDING" | "APPROVED" | "REJECTED";
    createdAt: string;
    updatedAt: string;
}

interface AdminRequestsResponse {
    success: boolean;
    requests: AdminRequest[];
    total: number;
}

type AdminRole = "ADMIN" | "SUPER_ADMIN";

const fetchUsers = async (): Promise<AdminRequest[]> => {
    const cookieStore = await cookies();
    const token = cookieStore.get("admin_access_token")?.value;

    if (!token) {
        throw new Error("Admin token not found");
    }

    const result = await fetchData<undefined, AdminRequestsResponse>({
        baseUrl: process.env.NEXT_PUBLIC_BASE_URL!,
        apiRoute: Axios_Route.adminRequests,
        method: AxiosMethodEnum.get,
        token,
    });

    return result?.requests ?? [];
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

const AccountReqPage = async () => {
    const [data, currentAdminRole] = await Promise.all([
        fetchUsers(),
        getAdminRole(),
    ]);

    return (
        <div className="bg-light-300 dark:bg-dark-900 px-8 py-10 !mt-[130px] md:!mt-[70px] w-full min-h-dvh">
            <div className="flex flex-col gap-6 bg-white dark:bg-dark-900 py-6 px-5 rounded-lg min-h-dvh">
                <p className="font-medium text-md md:text-xl text-gray-900 dark:text-white">
                    Account Registration Requests
                </p>

                <AccountRwqTableClient
                    data={data}
                    currentAdminRole={currentAdminRole}
                />
            </div>
        </div>
    );
};

export default AccountReqPage;
