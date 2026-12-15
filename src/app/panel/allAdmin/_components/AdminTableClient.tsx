'use client';

import Image from 'next/image';
import { useState } from 'react';
import imagesAddresses from '@/utils/imageAddresses';
import AdminTable, { Column } from '../../_components/AdminTable';
import ResponsivePagination from 'react-responsive-pagination';
import { useRouter, useSearchParams } from 'next/navigation';
import { useMediaQuery } from '@mui/material';
import DeleteAdminModal from '../../_components/DeleteAdminModal';
import { Axios_Route } from '@/utils/axiosRoutes';
import { AxiosMethodEnum } from '@/utils/type';
import showToast from '@/utils/toast';

interface Admin {
    _id: string;
    email: string;
    fullName: string;
    createdAt: string;
    updatedAt: string;
}

interface Props {
    data: Admin[];
    currentAdminRole: 'ADMIN' | 'SUPER_ADMIN';
}

const AdminTableClient = ({ data, currentAdminRole }: Props) => {
    const [admins, setAdmins] = useState<Admin[]>(data);
    const [currentPage, setCurrentPage] = useState(1);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [id, setId] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');

    const isMobile = useMediaQuery('(max-width:768px)');
    const router = useRouter();
    const searchParams = useSearchParams();

    const itemsPerPage = 5;
    const totalPages = Math.ceil(admins.length / itemsPerPage);

    const currentAdmins = admins.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const handlePageClick = (selectedItem: { selected: number }) => {
        const page = selectedItem.selected + 1;
        router.push(`?page=${page}`);
    };

    const handleDelete = async () => {
        if (!id || isSubmitting) return;

        setError('');
        setIsSubmitting(true);

        try {
            const obj = {
                apiRoute: `${Axios_Route.adminDeleteAdmin}/${id}`,
                data: {},
            };

            const response = await fetch('/api/post', {
                method: AxiosMethodEnum.post,
                headers: {
                    'Content-Type': 'application/json',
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
                    'Failed to delete admin'
                );
            }

            showToast(
                result?.message || 'Admin deleted successfully',
                'success'
            );

            setAdmins((prev) => {
                const updatedAdmins = prev.filter(
                    (admin) => admin._id !== id
                );

                const updatedTotalPages = Math.ceil(
                    updatedAdmins.length / itemsPerPage
                );

                if (currentPage > Math.max(updatedTotalPages, 1)) {
                    router.push(`?page=${Math.max(updatedTotalPages, 1)}`);
                }

                return updatedAdmins;
            });

            setShowDeleteModal(false);
            setId('');

        } catch (error) {
            console.error('Delete admin error:', error);

            const message =
                error instanceof Error
                    ? error.message
                    : 'Something went wrong';

            setError(message);
            showToast(message, 'error');

        } finally {
            setIsSubmitting(false);
        }
    };

    const columns: Column<Admin>[] = [
        {
            key: 'fullName',
            label: 'Name',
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
            key: 'email',
            label: 'Email',
        },

        ...(currentAdminRole === 'SUPER_ADMIN'
            ? [
                {
                    key: '_id' as const,
                    label: '',
                    render: (row: Admin) => (
                        <Image
                            src={imagesAddresses.icons.delete}
                            alt="Delete"
                            width={isMobile ? 16 : 20}
                            height={isMobile ? 16 : 20}
                            className="cursor-pointer"
                            onClick={() => {
                                setId(row._id);
                                setError('');
                                setShowDeleteModal(true);
                            }}
                        />
                    ),
                },
            ]
            : []),
    ];

    return (
        <>
            {showDeleteModal && (
                <DeleteAdminModal
                    setShowDeleteModal={setShowDeleteModal}
                    onDelete={handleDelete}
                    loading={isSubmitting}
                />
            )}

            <AdminTable columns={columns} data={currentAdmins} />

            {totalPages > 1 && (
                <div className="flex justify-center mt-7 overflow-x-auto">
                    <ResponsivePagination
                        current={currentPage}
                        total={totalPages}
                        onPageChange={(page) => setCurrentPage(page)}
                        maxWidth={300}
                    />
                </div>
            )}
        </>
    );
};

export default AdminTableClient;