
"use client";

import imagesAddresses from "@/utils/imageAddresses";
import SiteUrls from "@/utils/routs";
import Image from "next/image";
import { useRouter } from "next/navigation";

interface AccountRequest {
    _id: string;
    fullName: string;
    email: string;
    status: "PENDING" | "APPROVED" | "REJECTED";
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

interface AdminDashboardProps {
    stats: {
        borrowedBooks: number;
        borrowedReq: number;
        totalUsers: number;
        totalBooks: number;
    };
    borrowRequests: BorrowRequest[];
    accountRequests: AccountRequest[];
    latestBooks: Book[];
}

const AdminPage = (props: AdminDashboardProps) => {
    const router = useRouter();

    return (
        <div className="min-h-dvh w-full flex flex-col gap-6 !mt-[99px] md:!mt-[90px] lg:!mt-[110px] p-4 md:p-6 bg-light-300 dark:bg-dark-500">

            {/* Summary Boxes */}
            <div className="flex flex-col md:flex-row gap-4 !max-w-[1440px]">
                {[
                    { title: "Borrowed Books", value: props.stats.borrowedBooks },
                    { title: "Borrowed Requests", value: props.stats.borrowedReq },
                    { title: "Total Users", value: props.stats.totalUsers },
                    { title: "Total Books", value: props.stats.totalBooks },
                ].map((item, i) => (
                    <div
                        key={i}
                        className="bg-white dark:bg-dark-900 w-full p-4 md:p-5 rounded-lg flex flex-col gap-3 md:gap-5"
                    >
                        <p className="font-medium text-sm sm:text-base text-dark-50 dark:text-gray-400">
                            {item.title}
                        </p>

                        <p className="font-semibold text-2xl sm:text-[28px] text-dark-400 dark:text-white">
                            {item.value}
                        </p>
                    </div>
                ))}
            </div>

            <div className="flex flex-col xl:flex-row gap-4 !max-w-[1440px]">

                {/* Left Column */}
                <div className="w-full flex flex-col gap-[22px]">

                    {/* Borrow Requests */}
                    <div className="w-full flex flex-col gap-[14px] rounded-2xl bg-white dark:bg-dark-900 p-4">

                        <div className="flex justify-between items-center">
                            <div className="flex flex-col gap-1">
                                <p className="font-semibold text-base sm:text-lg text-dark-400 dark:text-white">
                                    Borrow Requests
                                </p>

                                <p className="text-xs text-dark-50 dark:text-gray-400">
                                    Review pending book borrowing requests
                                </p>
                            </div>

                            <div
                                className="font-semibold text-sm sm:text-base text-dark-400 dark:text-white cursor-pointer hover:opacity-70 transition-opacity shrink-0"
                                onClick={() => router.push(SiteUrls.adminBorrowReq)}
                            >
                                View All
                            </div>
                        </div>

                        {props.borrowRequests?.length > 0 ? (
                            <div className="flex flex-col gap-3">

                                {[...props.borrowRequests]
                                    .sort(
                                        (a, b) =>
                                            new Date(b.requestedAt).getTime() -
                                            new Date(a.requestedAt).getTime()
                                    )
                                    .slice(0, 5)
                                    .map((request) => (
                                        <div
                                            key={request._id}
                                            className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-3 sm:p-4 rounded-xl border border-light-300 dark:border-dark-400 bg-light-300/60 dark:bg-gray-900 hover:border-gray-300 dark:hover:border-gray-600 transition-all"
                                        >
                                            {/* Book Information */}
                                            <div className="flex items-center gap-3 min-w-0">

                                                <Image
                                                    src={
                                                        request.book?.bookImage ||
                                                        imagesAddresses.images.book1
                                                    }
                                                    alt={request.book?.title || "Book"}
                                                    width={55}
                                                    height={75}
                                                    className="w-[55px] h-[75px] object-cover rounded-lg shrink-0"
                                                />

                                                <div className="flex flex-col gap-1.5 min-w-0">
                                                    <p className="font-semibold text-sm sm:text-base text-dark-400 dark:text-white line-clamp-1">
                                                        {request.book?.title || "Unknown Book"}
                                                    </p>

                                                    <p className="text-xs sm:text-sm text-dark-50 dark:text-gray-400 truncate">
                                                        By {request.book?.author || "Unknown Author"}
                                                    </p>

                                                    <p className="text-xs text-dark-50 dark:text-gray-500">
                                                        {request.book?.genre}
                                                    </p>
                                                </div>
                                            </div>

                                            {/* User Information */}
                                            <div className="flex items-center gap-2 min-w-0">
                                                {request.user?.profileImage ? (
                                                    <Image
                                                        src={request.user.profileImage}
                                                        alt={request.user.fullName}
                                                        width={36}
                                                        height={36}
                                                        className="w-9 h-9 rounded-full object-cover shrink-0"
                                                    />
                                                ) : (
                                                    <div className="w-9 h-9 rounded-full flex items-center justify-center bg-white dark:bg-dark-800 border border-light-300 dark:border-dark-400 shrink-0">
                                                        <svg
                                                            width="18"
                                                            height="18"
                                                            viewBox="0 0 24 24"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            strokeWidth="1.7"
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                            className="text-dark-400 dark:text-gray-300"
                                                        >
                                                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                                            <circle cx="12" cy="7" r="4" />
                                                        </svg>
                                                    </div>
                                                )}

                                                <div className="flex flex-col gap-1 min-w-0">
                                                    <p className="font-medium text-sm text-dark-400 dark:text-white truncate">
                                                        {request.user?.fullName || "Unknown User"}
                                                    </p>

                                                    <p className="text-xs text-dark-50 dark:text-gray-400 truncate">
                                                        {request.user?.email}
                                                    </p>

                                                    <p className="text-[11px] text-dark-50 dark:text-gray-500">
                                                        ID: {request.user?.universityId}
                                                    </p>
                                                </div>
                                            </div>

                                            {/* Request Details */}
                                            <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2 shrink-0">

                                                <span className="text-xs text-dark-50 dark:text-gray-400">
                                                    Qty: {request.quantity}
                                                </span>

                                                <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] sm:text-xs font-semibold bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                                                    Pending
                                                </span>

                                                <span className="text-[10px] text-dark-50 dark:text-gray-500">
                                                    {new Date(request.requestedAt || request.createdAt).toLocaleDateString("en-US", {
                                                        year: "numeric",
                                                        month: "short",
                                                        day: "numeric",
                                                    })}
                                                </span>
                                            </div>
                                        </div>
                                    ))}

                                {props.borrowRequests.length > 5 && (
                                    <p className="text-xs text-center text-dark-50 dark:text-gray-400 pt-1">
                                        +{props.borrowRequests.length - 5} more requests
                                    </p>
                                )}
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center gap-4 py-8">
                                <Image
                                    src={imagesAddresses.images.emptyBorrowRequests}
                                    alt="No pending borrow requests"
                                    width={193}
                                    height={144}
                                    className="dark:hidden"
                                />

                                <Image
                                    src={imagesAddresses.images.emptyBorrowRequestsDark}
                                    alt="No pending borrow requests"
                                    width={193}
                                    height={144}
                                    className="hidden dark:block"
                                />

                                <p className="text-base font-semibold text-dark-400 dark:text-white">
                                    No Pending Book Requests
                                </p>

                                <p className="text-sm font-normal text-dark-50 dark:text-gray-400 text-center">
                                    There are no borrow book requests awaiting your review at this time.
                                </p>
                            </div>
                        )}
                    </div>


                    {/* Account Requests */}
                    <div className="w-full flex flex-col gap-4 rounded-2xl bg-white dark:bg-dark-900 p-4">

                        <div className="flex justify-between items-center">
                            <div className="flex flex-col gap-1">
                                <p className="font-semibold text-base sm:text-lg text-dark-400 dark:text-white">
                                    Account Requests
                                </p>

                                <p className="text-xs text-dark-50 dark:text-gray-400">
                                    Review new account registration requests
                                </p>
                            </div>

                            <div
                                className="flex items-center gap-1 text-sm font-semibold text-dark-400 dark:text-white cursor-pointer hover:opacity-70 transition-opacity"
                                onClick={() => router.push(SiteUrls.adminAccountReq)}
                            >
                                View All
                            </div>
                        </div>

                        {props.accountRequests?.length > 0 ? (
                            <div className="flex flex-col gap-3">
                                {props.accountRequests.slice(0, 5).map((request) => (
                                    <div
                                        key={request._id}
                                        className="flex items-center justify-between gap-3 p-3 sm:p-4 rounded-xl border border-light-300 dark:border-dark-400 bg-light-300/60 dark:bg-gray-900 hover:border-gray-300 dark:hover:border-gray-600 transition-all"
                                    >
                                        <div className="flex items-center gap-3 min-w-0">

                                            {/* User Icon */}
                                            <div className="w-11 h-11 shrink-0 rounded-xl flex items-center justify-center bg-white dark:bg-dark-800 border border-light-300 dark:border-dark-400">
                                                <svg
                                                    width="21"
                                                    height="21"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="1.7"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    className="text-dark-400 dark:text-gray-300"
                                                >
                                                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                                    <circle cx="12" cy="7" r="4" />
                                                </svg>
                                            </div>

                                            {/* User Information */}
                                            <div className="flex flex-col gap-1 min-w-0">
                                                <p className="font-semibold text-sm sm:text-base text-dark-400 dark:text-white truncate">
                                                    {request.fullName}
                                                </p>

                                                <p className="text-xs sm:text-sm text-dark-50 dark:text-gray-400 truncate">
                                                    {request.email}
                                                </p>

                                                <p className="text-[11px] text-dark-50 dark:text-gray-500">
                                                    {new Date(request.createdAt).toLocaleDateString("en-US", {
                                                        year: "numeric",
                                                        month: "short",
                                                        day: "numeric",
                                                    })}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Status */}
                                        <div className="flex flex-col items-end gap-2 shrink-0">
                                            <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] sm:text-xs font-semibold bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400">
                                                <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                                                Pending
                                            </span>

                                            <span className="text-[10px] text-dark-50 dark:text-gray-500">
                                                Awaiting review
                                            </span>
                                        </div>
                                    </div>
                                ))}

                                {props.accountRequests.length > 5 && (
                                    <p className="text-xs text-center text-dark-50 dark:text-gray-400 pt-1">
                                        +{props.accountRequests.length - 5} more requests
                                    </p>
                                )}
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center gap-3 py-8">
                                <Image
                                    src={imagesAddresses.images.emptyAccountRequests}
                                    alt="No account requests"
                                    width={150}
                                    height={112}
                                    className="dark:hidden"
                                />

                                <Image
                                    src={imagesAddresses.images.emptyAccountRequestsDark}
                                    alt="No account requests"
                                    width={150}
                                    height={112}
                                    className="hidden dark:block"
                                />

                                <p className="text-base font-semibold text-dark-400 dark:text-white">
                                    All Caught Up!
                                </p>

                                <p className="text-sm text-dark-50 dark:text-gray-400 text-center">
                                    There are no new account requests to review.
                                </p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Column */}
                <div className="w-full flex flex-col gap-[14px] rounded-2xl bg-white dark:bg-dark-900 p-4">

                    <div className="flex justify-between items-center">
                        <p className="font-semibold text-base sm:text-lg text-dark-400 dark:text-white">
                            Recently Added Books
                        </p>

                        <p
                            className="font-semibold text-sm sm:text-lg text-dark-400 dark:text-white cursor-pointer"
                            onClick={() => router.push(SiteUrls.adminAllBooks)}
                        >
                            View All
                        </p>
                    </div>

                    {/* Add New Book */}
                    <div
                        className="px-3 py-2 sm:px-4 sm:py-[14px] flex gap-2 sm:gap-[14px] rounded-lg border border-light-300 dark:border-dark-400 bg-light-300 dark:bg-gray-900 cursor-pointer"
                        onClick={() => router.push(SiteUrls.adminAddBook)}
                    >
                        <Image
                            src={imagesAddresses.icons.plus2}
                            alt="add"
                            width={20}
                            height={20}
                            className="dark:hidden"
                        />

                        <Image
                            src={imagesAddresses.icons.plus}
                            alt="add"
                            width={20}
                            height={20}
                            className="hidden dark:block"
                        />

                        <p className="font-medium text-sm sm:text-[18px] text-dark-400 dark:text-white">
                            Add New Book
                        </p>
                    </div>

                    {/* Latest Books */}
                    {props.latestBooks?.length > 0 ? (
                        <div className="flex flex-col gap-6">
                            {props.latestBooks.slice(0, 6).map((book) => (
                                <div
                                    key={book._id}
                                    className="flex gap-3 items-center min-w-0"
                                >
                                    <Image
                                        src={book.bookImage || imagesAddresses.images.book1}
                                        alt={book.title}
                                        width={55}
                                        height={76}
                                        className="w-[55px] h-[76px] object-cover rounded-md shrink-0"
                                    />

                                    <div className="flex flex-col gap-2 min-w-0">
                                        <p className="font-semibold text-sm sm:text-base text-dark-400 dark:text-white line-clamp-2">
                                            {book.title}
                                        </p>

                                        <p className="font-normal text-[14px] text-dark-50 dark:text-gray-400 truncate">
                                            By {book.author}
                                        </p>

                                        <p className="font-normal text-xs text-dark-50 dark:text-gray-500">
                                            {new Date(book.createdAt).toLocaleDateString("en-US", {
                                                year: "numeric",
                                                month: "short",
                                                day: "numeric",
                                            })}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center gap-3 py-8">
                            <Image
                                src={imagesAddresses.images.book1}
                                alt="No books"
                                width={100}
                                height={120}
                                className="opacity-50"
                            />

                            <p className="text-base font-semibold text-dark-400 dark:text-white">
                                No Books Added Yet
                            </p>

                            <p className="text-sm text-dark-50 dark:text-gray-400 text-center">
                                Recently added books will appear here.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminPage;
