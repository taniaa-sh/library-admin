'use client';

import { useState } from 'react';
import AdminTable, { Column } from '../../_components/AdminTable';
import ReactPaginate from 'react-paginate';
import { useRouter } from 'next/navigation';
import { BorrowRequest } from '../page';
import BlockReasonModal from './BlockReasonModal';
import { Axios_Route } from '@/utils/axiosRoutes';
import { AxiosMethodEnum } from '@/utils/type';
import showToast from '@/utils/toast';

interface Props {
    data: BorrowRequest[];
}

type ActionType = 'approve' | 'reject';

const formatDate = (date: string | null) => {
    if (!date) return '-';

    return new Date(date).toLocaleDateString('en-GB', {
        year: 'numeric',
        month: 'short',
        day: '2-digit',
    });
};

const BorrowReqClient = ({ data }: Props) => {
    const router = useRouter();

    const totalPages = 10;

    const [loadingId, setLoadingId] = useState<number | null>(null);
    const [selectedRequest, setSelectedRequest] =
        useState<BorrowRequest | null>(null);

    const [rejectReason, setRejectReason] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const [showRejectModal, setShowRejectModal] = useState(false);

    const handlePageClick = (selectedItem: { selected: number }) => {
        const page = selectedItem.selected + 1;
        router.push(`?page=${page}`);
    };

    const handleApprove = async (request: BorrowRequest) => {
        if (loadingId !== null) return;

        const confirmed = window.confirm(
            `Are you sure you want to approve the borrow request for "${request.book.title}"?`
        );

        if (!confirmed) return;

        await handleAction(request, 'approve');
    };

    const openRejectModal = (request: BorrowRequest) => {
        setSelectedRequest(request);
        setRejectReason('');
        setError('');
        setShowRejectModal(true);
    };

    const handleBlockResonReq = async (reason: string) => {
        if (!selectedRequest || !reason.trim() || loadingId !== null) return;

        setError("");
        setLoadingId(selectedRequest.id);

        try {
            const obj = {
                apiRoute: Axios_Route.adminRejectBorrowRequest,
                data: {
                    requestId: selectedRequest.id,
                    reason: reason.trim(),
                },
            };

            const response = await fetch("/api/post", {
                method: AxiosMethodEnum.post,
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(obj),
            });

            const res = await response.json();
            const result = res?.response ?? res;

            if (
                !response.ok ||
                res?.success === false ||
                result?.success === false ||
                result?.error
            ) {
                throw new Error(
                    result?.message ||
                    result?.detail ||
                    res?.message ||
                    "Failed to reject borrow request"
                );
            }

            showToast(
                result?.message || "Borrow request rejected successfully",
                "success"
            );

            setShowRejectModal(false);
            setSelectedRequest(null);

            router.refresh();

        } catch (error) {
            console.error("Reject request error:", error);

            const message =
                error instanceof Error
                    ? error.message
                    : "Something went wrong";

            setError(message);
            showToast(message, "error");

        } finally {
            setLoadingId(null);
        }
    };

    const handleAction = async (
        request: BorrowRequest,
        action: ActionType,
        reason?: string
    ) => {
        if (loadingId !== null) return;

        setLoadingId(request.id);
        setError('');
        setSuccess('');

        try {
            const response = await fetch(
                `/api/reservation/admin/${request.id}/${action}`,
                {
                    method: 'PATCH',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    credentials: 'include',
                    ...(action === 'reject'
                        ? {
                            body: JSON.stringify({ reason }),
                        }
                        : {}),
                }
            );

            const result = await response.json();

            if (!response.ok || result.success === false) {
                throw new Error(
                    result.message || 'Something went wrong.'
                );
            }

            setSuccess(
                action === 'approve'
                    ? 'Borrow request approved successfully.'
                    : 'Borrow request rejected successfully.'
            );

            setShowRejectModal(false);
            setSelectedRequest(null);
            setRejectReason('');

            router.refresh();
        } catch (err) {
            const message =
                err instanceof Error
                    ? err.message
                    : 'Failed to process borrow request.';

            setError(message);
        } finally {
            setLoadingId(null);
        }
    };

    const columns: Column<BorrowRequest>[] = [
        {
            key: 'book',
            label: 'Book',
            render: (row) => (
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
            ),
        },
        {
            key: 'user',
            label: 'User Requested',
            render: (row) => (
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
            ),
        },
        {
            key: 'quantity',
            label: 'Quantity',
            render: (row) => (
                <span className="font-semibold">{row.quantity}</span>
            ),
        },
        {
            key: 'status',
            label: 'Status',
            render: (row) => {
                const statusStyles: Record<string, string> = {
                    PENDING:
                        'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300',
                    APPROVED:
                        'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
                    REJECTED:
                        'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300',
                    BORROWED:
                        'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300',
                    RETURNED:
                        'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300',
                    CANCELLED:
                        'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300',
                };

                return (
                    <span
                        className={`inline-flex rounded-lg px-3 py-2 text-xs font-medium whitespace-nowrap ${statusStyles[row.status] || statusStyles.CANCELLED
                            }`}
                    >
                        {row.status}
                    </span>
                );
            },
        },
        {
            key: 'requestedAt',
            label: 'Requested Date',
            render: (row) => formatDate(row.requestedAt),
        },
        // {
        //     key: 'approvedAt',
        //     label: 'Approved Date',
        //     render: (row) => formatDate(row.approvedAt),
        // },
        // {
        //     key: 'borrowedAt',
        //     label: 'Borrowed Date',
        //     render: (row) => formatDate(row.borrowedAt),
        // },
        // {
        //     key: 'dueDate',
        //     label: 'Due Date',
        //     render: (row) => formatDate(row.dueDate),
        // },
        // {
        //     key: 'returnedAt',
        //     label: 'Returned Date',
        //     render: (row) => formatDate(row.returnedAt),
        // },
        {
            key: 'rejectedReason',
            label: 'Rejected Reason',
            render: (row) => (
                <span className="text-sm text-red-500 max-w-[180px] block break-words">
                    {row.rejectedReason || '-'}
                </span>
            ),
        },
        {
            key: 'id',
            label: 'Actions',
            render: (row) => (
                <div className="flex items-center gap-2">
                    {row.status === 'PENDING' ? (
                        <>
                            <button
                                type="button"
                                disabled={loadingId !== null}
                                onClick={() => handleApprove(row)}
                                className="flex items-center justify-center gap-1.5 rounded-lg bg-green-600 px-1 py-2 text-xs font-medium text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                Approve
                            </button>

                            <button
                                type="button"
                                disabled={loadingId !== null}
                                onClick={() => openRejectModal(row)}
                                className="flex items-center justify-center gap-1.5 rounded-lg bg-red-500 px-1 py-2 text-xs font-medium text-white transition hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                Reject
                            </button>
                        </>
                    ) : (
                        <span className="text-xs text-gray-400 dark:text-gray-500">
                            No actions available
                        </span>
                    )}
                </div>
            ),
        },
    ];

    return (
        <>
            {showRejectModal && selectedRequest && (
                <BlockReasonModal
                    setShowBlockReasonModal={setShowRejectModal}
                    onSubmit={(reason) => handleBlockResonReq(reason)}
                />
            )}
            <div className="flex flex-col gap-4">

                {success && (
                    <div className="flex items-center justify-between gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700 dark:border-green-900/50 dark:bg-green-900/20 dark:text-green-300">
                        <span>✓ {success}</span>
                        <button
                            type="button"
                            onClick={() => setSuccess('')}
                            className="text-lg"
                        >
                            ×
                        </button>
                    </div>
                )}

                {error && !showRejectModal && (
                    <div className="flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-900/20 dark:text-red-300">
                        <span>{error}</span>
                        <button
                            type="button"
                            onClick={() => setError('')}
                            className="text-lg"
                        >
                            ×
                        </button>
                    </div>
                )}

                <AdminTable
                    columns={columns}
                    data={data}
                />

                {totalPages > 1 && (
                    <div className="mt-7 flex justify-center overflow-x-auto dark:!text-white">
                        <ReactPaginate
                            previousLabel="‹"
                            nextLabel="›"
                            breakLabel="…"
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
            </div>
        </>
    );
};

export default BorrowReqClient;
