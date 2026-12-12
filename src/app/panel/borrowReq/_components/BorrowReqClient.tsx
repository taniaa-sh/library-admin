'use client';

import Image from 'next/image';
import { useState } from 'react';
import AdminTable, { Column } from '../../_components/AdminTable';
import ReactPaginate from 'react-paginate';
import { useRouter } from 'next/navigation';
import { BorrowRequest } from '../page';

interface Props {
    data: BorrowRequest[];
}

const formatDate = (date: string | null) => {
    if (!date) return '-';

    return new Date(date).toLocaleDateString('en-GB', {
        year: 'numeric',
        month: 'short',
        day: '2-digit',
    });
};

const BorrowReqClient = ({ data }: Props) => {
    const [borrowReq] = useState<BorrowRequest[]>(data);
    const router = useRouter();

    const totalPages = 10;

    const handlePageClick = (selectedItem: { selected: number }) => {
        const page = selectedItem.selected + 1;
        router.push(`?page=${page}`);
    };

    const columns: Column<BorrowRequest>[] = [
        {
            key: 'book',
            label: 'Book',
            render: (row) => (
                <div className="flex items-center gap-3">
                    <div className="flex flex-col gap-1">
                        <span className="font-medium text-gray-900 dark:text-white">
                            {row.book.title}
                        </span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                            {row.book.author}
                        </span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                            {row.book.genre}
                        </span>
                    </div>
                </div>
            ),
        },
        {
            key: 'user',
            label: 'User Requested',
            render: (row) => (
                <div className="flex items-center gap-3">
                    <div className="flex flex-col gap-1">
                        <span className="font-medium text-gray-900 dark:text-white">
                            {row.user.fullName}
                        </span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                            {row.user.email}
                        </span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                            ID: {row.user.universityId}
                        </span>
                    </div>
                </div>
            ),
        },
        {
            key: 'quantity',
            label: 'Quantity',
            render: (row) => (
                <span>{row.quantity}</span>
            ),
        },
        {
            key: 'status',
            label: 'Status',
            render: (row) => (
                <span
                    className={`rounded-lg px-3 py-2 text-xs font-medium ${row.status === "PENDING"
                        ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300"
                        : row.status === "APPROVED"
                            ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300"
                            : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300"
                        }`}
                >
                    {row.status}
                </span>
            ),
        },
        {
            key: 'requestedAt',
            label: 'Requested Date',
            render: (row) => formatDate(row.requestedAt),
        },
        {
            key: 'approvedAt',
            label: 'Approved Date',
            render: (row) => formatDate(row.approvedAt),
        },
        {
            key: 'borrowedAt',
            label: 'Borrowed Date',
            render: (row) => formatDate(row.borrowedAt),
        },
        {
            key: 'dueDate',
            label: 'Due Date',
            render: (row) => formatDate(row.dueDate),
        },
        {
            key: 'returnedAt',
            label: 'Returned Date',
            render: (row) => formatDate(row.returnedAt),
        },
        {
            key: 'rejectedReason',
            label: 'Rejected Reason',
            render: (row) => (
                <span className="text-sm text-red-500">
                    {row.rejectedReason || '-'}
                </span>
            ),
        },
    ];

    return (
        <>
            <AdminTable
                columns={columns}
                data={borrowReq}
            />

            {totalPages > 1 && (
                <div className="flex justify-center mt-7 overflow-x-auto dark:!text-white">
                    <ReactPaginate
                        previousLabel={"‹"}
                        nextLabel={"›"}
                        breakLabel={"…"}
                        pageCount={totalPages}
                        marginPagesDisplayed={1}
                        pageRangeDisplayed={3}
                        onPageChange={handlePageClick}
                        containerClassName="flex items-center gap-1 text-xs sm:text-sm cursor-pointer select-none whitespace-nowrap"
                        pageClassName="px-2 sm:px-3 py-1 border rounded-md border-gray-300 dark:border-dark-400 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-dark-400 transition"
                        activeClassName="bg-primary-admin text-white border-primary-admin"
                        previousClassName="px-2 sm:px-3 py-1 border rounded-md border-gray-300 dark:border-dark-400 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-dark-400 transition"
                        nextClassName="px-2 sm:px-3 py-1 border rounded-md border-gray-300 dark:border-dark-400 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-dark-400 transition"
                        disabledClassName="opacity-40 cursor-not-allowed"
                        breakClassName="dark:text-white text-gray-700"
                    />
                </div>
            )}
        </>
    );
};

export default BorrowReqClient;
