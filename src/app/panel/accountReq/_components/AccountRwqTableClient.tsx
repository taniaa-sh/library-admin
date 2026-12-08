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
                currentAdminRole === "SUPER_ADMIN" && row.status === "PENDING" ? (
                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={() => {
                                setSelectedRequestId(row._id);
                                setShowApproveModal(true);
                            }}
                            className="rounded-lg bg-[#ECFDF3] px-3 py-2 text-xs text-[#027A48] dark:bg-[#064e3b] dark:text-[#86efac]"
                        >
                            Approve
                        </button>

                        <button
                            type="button"
                            onClick={() => {
                                setSelectedRequestId(row._id);
                                setShowDenyModal(true);
                            }}
                            className="rounded-lg bg-[#FFF1F3] px-3 py-2 text-xs text-[#C01048] dark:bg-[#5c0d2b] dark:text-[#fca5a5]"
                        >
                            Reject
                        </button>
                    </div>
                ) : row.status !== "PENDING" ? (
                    <span className="text-xs text-gray-500">Processed</span>
                ) : (
                    <span className="text-xs text-gray-500">Pending</span>
                )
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
