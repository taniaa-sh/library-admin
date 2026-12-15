'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import AdminTable, { Column } from '../../_components/AdminTable';
import DenyAccountModal from './DenyAccountModal';
import ApproveReq from './ApproveReq';

type AdminRequest = {
    _id: string;
    fullName: string;
    email: string;
    status: "PENDING" | "APPROVED" | "REJECTED";
    createdAt: string;
    updatedAt: string;
};

type AdminRole = "ADMIN" | "SUPER_ADMIN";

interface Props {
    data: AdminRequest[];
    currentAdminRole: AdminRole;
}

const AccountRwqTableClient = ({ data, currentAdminRole }: Props) => {
    const [accountRequests, setAccountRequests] = useState<AdminRequest[]>(data);
    const [selectedRequestId, setSelectedRequestId] = useState<string>("");
    const [showApproveModal, setShowApproveModal] = useState(false);
    const [showDenyModal, setShowDenyModal] = useState(false);

    const router = useRouter();

    const handleSuccess = () => {
        setAccountRequests((prev) =>
            prev.filter((request) => request._id !== selectedRequestId)
        );

        setSelectedRequestId("");
        setShowApproveModal(false);
        setShowDenyModal(false);

        router.refresh();
    };

    const columns: Column<AdminRequest>[] = [
        {
            key: 'fullName',
            label: 'Full Name',
        },
        {
            key: 'email',
            label: 'Email',
        },
        {
            key: 'createdAt',
            label: 'Date Joined',
            render: (row) => (
                <span>
                    {new Date(row.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: '2-digit',
                    })}
                </span>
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
            key: 'status',
            label: 'Action',
            render: (row) => (
                <div className="flex items-center gap-2">

                    {currentAdminRole === "SUPER_ADMIN" &&
                        row.status === "PENDING" ? (
                        <>
                            {/* Approve */}
                            <button
                                type="button"
                                title="Approve request"
                                aria-label="Approve request"
                                onClick={() => {
                                    setSelectedRequestId(row._id);
                                    setShowApproveModal(true);
                                }}
                                className="
                            group flex h-9 w-9 items-center justify-center
                            rounded-xl
                            border border-emerald-200
                            bg-emerald-50
                            text-emerald-600
                            transition-all duration-200
                            hover:border-emerald-400
                            hover:bg-emerald-500
                            hover:text-white
                            hover:shadow-md hover:shadow-emerald-500/20
                            active:scale-95
                            dark:border-emerald-500/20
                            dark:bg-emerald-500/10
                            dark:text-emerald-400
                            dark:hover:bg-emerald-500
                            dark:hover:text-white
                        "
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="h-4 w-4"
                                >
                                    <path d="m5 12 4 4L19 6" />
                                </svg>
                            </button>

                            {/* Reject */}
                            <button
                                type="button"
                                title="Reject request"
                                aria-label="Reject request"
                                onClick={() => {
                                    setSelectedRequestId(row._id);
                                    setShowDenyModal(true);
                                }}
                                className="
                            group flex h-9 w-9 items-center justify-center
                            rounded-xl
                            border border-rose-200
                            bg-rose-50
                            text-rose-600
                            transition-all duration-200
                            hover:border-rose-400
                            hover:bg-rose-500
                            hover:text-white
                            hover:shadow-md hover:shadow-rose-500/20
                            active:scale-95
                            dark:border-rose-500/20
                            dark:bg-rose-500/10
                            dark:text-rose-400
                            dark:hover:bg-rose-500
                            dark:hover:text-white
                        "
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="h-4 w-4"
                                >
                                    <path d="M18 6 6 18" />
                                    <path d="m6 6 12 12" />
                                </svg>
                            </button>
                        </>
                    ) : row.status === "APPROVED" ? (
                        <span className="
                    inline-flex items-center gap-1.5
                    rounded-lg px-3 py-1.5
                    bg-emerald-50 text-emerald-700
                    dark:bg-emerald-500/10 dark:text-emerald-400
                    text-xs font-medium
                ">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            Approved
                        </span>
                    ) : row.status === "REJECTED" ? (
                        <span className="
                    inline-flex items-center gap-1.5
                    rounded-lg px-3 py-1.5
                    bg-rose-50 text-rose-700
                    dark:bg-rose-500/10 dark:text-rose-400
                    text-xs font-medium
                ">
                            <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
                            Rejected
                        </span>
                    ) : (
                        <span className="
                    inline-flex items-center gap-1.5
                    rounded-lg px-3 py-1.5
                    bg-amber-50 text-amber-700
                    dark:bg-amber-500/10 dark:text-amber-400
                    text-xs font-medium
                ">
                            <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                            Pending
                        </span>
                    )}
                </div>
            ),
        },
    ];

    return (
        <>
            {showApproveModal && (
                <ApproveReq
                    setShowApproveModal={setShowApproveModal}
                    requestId={selectedRequestId}
                    onSuccess={handleSuccess}
                />
            )}

            {showDenyModal && (
                <DenyAccountModal
                    setShowDenyModal={setShowDenyModal}
                    requestId={selectedRequestId}
                    onSuccess={handleSuccess}
                />
            )}

            <AdminTable
                columns={columns}
                data={accountRequests}
            />

            {accountRequests.length === 0 && (
                <p className="py-8 text-center text-sm text-gray-500 dark:text-gray-400">
                    No registration requests found.
                </p>
            )}
        </>
    );
};

export default AccountRwqTableClient;
