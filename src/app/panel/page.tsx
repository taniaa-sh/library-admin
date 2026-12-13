
import { cookies } from "next/headers";
import { AxiosMethodEnum } from "@/utils/type";
import { Axios_Route } from "@/utils/axiosRoutes";
import { fetchData } from "@/utils/utils";
import AdminDashboard from "./_components/AdminDashboard";

interface User {
    _id: string;
    id: number;
    email: string;
    fullName: string;
    universityId: string;
    role: "ADMIN" | "USER";
    profileImage?: string;
    createdAt: string;
    updatedAt: string;
}

interface BorrowRequest {
    _id: string;
    id: number;
    user: {
        _id: string;
        email: string;
        fullName: string;
        universityId: string;
        profileImage?: string;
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
    status: "PENDING" | "APPROVED" | "BORROWED" | "RETURNED" | "REJECTED" | "OVERDUE";
    requestedAt: string;
    createdAt: string;
    updatedAt: string;
}

interface Book {
    _id: string;
    id: number;
    title: string;
    author: string;
    genre: string;
    bookVideo: string;
    bookPrimaryColor: string;
    bookImage: string;
    totalNumberOfBooks: number;
    description: string;
    bookPdf: string;
    createdAt: string;
    updatedAt: string;
}

interface BooksApiResponse {
    success: boolean;
    count: number;
    data: Book[];
}

interface AdminRequest {
    _id: string;
    fullName: string;
    email: string;
    status: "PENDING" | "APPROVED" | "REJECTED";
    createdAt: string;
    updatedAt: string;
}

interface ListResponse<T> {
    success?: boolean;
    requests?: T[];
    users?: T[];
    books?: T[];
    data?: T[];
    total?: number;
}

const getData = async <T,>(
    apiRoute: string,
    token: string,
    responseKey?: keyof ListResponse<T>
): Promise<T[]> => {
    try {
        const result = await fetchData<
            undefined,
            T[] | ListResponse<T>
        >({
            baseUrl: process.env.NEXT_PUBLIC_BASE_URL!,
            apiRoute,
            method: AxiosMethodEnum.get,
            token,
        });

        if (Array.isArray(result)) {
            return result;
        }

        if (responseKey && result?.[responseKey]) {
            return result[responseKey] as T[];
        }

        return result?.data ?? [];
    } catch (error) {
        console.error(`Dashboard API Error: ${apiRoute}`, error);
        return [];
    }
};

// Latest Books API
const fetchLatestBooks = async (token: string): Promise<Book[]> => {
    try {
        const response = await fetchData<undefined, BooksApiResponse>({
            baseUrl: process.env.NEXT_PUBLIC_BASE_URL!,
            apiRoute: Axios_Route.allBookLatest,
            method: AxiosMethodEnum.get,
            token,
        });

        return response?.data ?? [];
    } catch (error) {
        console.error("Latest Books API Error:", error);
        return [];
    }
};

// Rezervation API
const fetchRezervation = async (token: string): Promise<any[]> => {
    try {
        const response = await fetchData<undefined, any>({
            baseUrl: process.env.NEXT_PUBLIC_BASE_URL!,
            apiRoute: Axios_Route.allReservation,
            method: AxiosMethodEnum.get,
            token,
        });

        return response?.data?.data ?? [];
    } catch (error) {
        console.error("Latest Books API Error:", error);
        return [];
    }
};

const AdminPage = async () => {
    const cookieStore = await cookies();
    const token = cookieStore.get("admin_access_token")?.value;

    if (!token) {
        throw new Error("Admin token not found");
    }

    const [
        users,
        books,
        latestBooks,
        allBorrowRequests,
        allAccountRequests,
    ] = await Promise.all([
        // All Users
        getData<User>(
            Axios_Route.allUser,
            token,
            "users"
        ),

        // All Books
        getData<Book>(
            Axios_Route.allBook,
            token,
            "books"
        ),

        // Latest Books
        fetchLatestBooks(token),

        // All Borrow Requests
        fetchRezervation(token),

        // All Account Requests
        getData<AdminRequest>(
            Axios_Route.adminRequests,
            token,
            "requests"
        ),
    ]);

    // Pending Borrow Requests
    const borrowRequests = allBorrowRequests.filter(
        (request) => request.status === "PENDING"
    );

    // Pending Account Requests
    const accountRequests = allAccountRequests.filter(
        (request) => request.status === "PENDING"
    );

    // Dashboard Statistics
    const stats = {
        borrowedBooks: allBorrowRequests.filter(
            (request) => request.status === "BORROWED"
        ).length,

        borrowedReq: allBorrowRequests.length,

        totalUsers: users.filter(
            (user) => user.role === "USER"
        ).length,

        totalBooks: books.length,
    };

    return (
        <AdminDashboard
            stats={stats}
            borrowRequests={borrowRequests}
            accountRequests={accountRequests}
            latestBooks={latestBooks}
        />
    );
};

export default AdminPage;
