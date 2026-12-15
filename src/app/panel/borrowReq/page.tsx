
import { cookies } from "next/headers";
import { fetchData } from "@/utils/utils";
import BorrowReqClient from "./_components/BorrowReqClient";
import { Axios_Route } from "@/utils/axiosRoutes";
import { AxiosMethodEnum } from "@/utils/type";

export interface BorrowRequest {
    _id: string;
    id: number;
    user: {
        _id: string;
        email: string;
        fullName: string;
        universityId: string;
        profileImage: string;
    };
    book: {
        _id: string;
        id: number;
        title: string;
        author: string;
        genre: string;
        bookImage: string;
    };
    quantity: number;
    status: "PENDING" | "APPROVED" | "BORROWED" | "RETURNED" | "REJECTED";
    approvedAt: string | null;
    borrowedAt: string | null;
    dueDate: string | null;
    returnedAt: string | null;
    rejectedReason: string | null;
    requestedAt: string;
    createdAt: string;
    updatedAt: string;
    __v: number;
}

const fetchUsers = async () => {
    const cookieStore = await cookies();
    const token = cookieStore.get("admin_access_token")?.value;

    if (!token) {
        throw new Error("Admin token not found");
    }

    return await fetchData<undefined, any>({
        baseUrl: process.env.NEXT_PUBLIC_BASE_URL!,
        apiRoute: Axios_Route.allReservation,
        method: AxiosMethodEnum.get,
        token,
    });
};

const AllUsersPage = async () => {
    const result = await fetchUsers();

    return (
        <div className="bg-light-300 dark:bg-dark-500 px-8 py-10 mt-16 md:!mt-[70px] w-full min-h-dvh">
            <div className="flex flex-col gap-6 bg-light-300 dark:bg-dark-500 py-6 px-5 rounded-lg min-h-dvh">
                <p className="font-medium text-md md:text-xl text-gray-900 dark:text-white">
                    Borrow Book Requests
                </p>

                <BorrowReqClient
                    data={result.data.data as BorrowRequest[]}
                />
            </div>
        </div>
    );
};

export default AllUsersPage;
