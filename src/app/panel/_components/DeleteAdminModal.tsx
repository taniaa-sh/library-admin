"use client";

import CustomButton from "@/components/CustomButton";
import imagesAddresses from "@/utils/imageAddresses";
import Image from "next/image";
import { useEffect, useState } from "react";

interface DeleteModalProps {
    setShowDeleteModal: React.Dispatch<React.SetStateAction<boolean>>;
    onDelete: () => void;
    isUser?: boolean;
    isBook?: boolean;
    isReq?: boolean;
    loading?: boolean;
}

const DeleteAdminModal = ({
    setShowDeleteModal,
    onDelete,
    isUser,
    isBook,
    isReq,
    loading,
}: DeleteModalProps) => {
    const [isClosing, setIsClosing] = useState(false);

    const itemType = isUser
        ? "user"
        : isBook
            ? "book"
            : isReq
                ? "request"
                : "admin";

    const handleClose = () => {
        setIsClosing(true);
        setTimeout(() => setShowDeleteModal(false), 250);
    };

    useEffect(() => {
        document.body.style.overflowY = "hidden";

        return () => {
            document.body.style.overflowY = "auto";
        };
    }, []);

    return (
        <>
            {/* Desktop */}
            <div className="hidden md:flex items-center justify-center fixed inset-0 w-full h-full bg-black/70 z-[10002]">
                <div className="w-[450px] z-10 flex flex-col gap-4 dark:bg-gray-900 bg-white rounded-xl p-4 border border-gray-700 shadow-lg">
                    <Image
                        src={imagesAddresses.icons.modalClose}
                        alt="close"
                        width={24}
                        height={24}
                        className="!cursor-pointer self-end dark:hidden"
                        onClick={handleClose}
                    />

                    <Image
                        src={imagesAddresses.icons.modalCloseWhite}
                        alt="close"
                        width={24}
                        height={24}
                        className="!cursor-pointer self-end hidden dark:flex"
                        onClick={handleClose}
                    />

                    <div className="flex flex-col items-center gap-4">
                        <Image
                            src={imagesAddresses.icons.deny}
                            alt="delete"
                            width={70}
                            height={70}
                        />

                        <p className="dark:text-gray-400 text-gray-600 text-center text-sm">
                            Are you sure you want to delete this {itemType}?
                        </p>

                        <div className="w-full flex gap-2 justify-start">
                            <CustomButton
                                text="delete"
                                color="red1"
                                containerClassName="w-fit cursor-pointer flex text-nowrap"
                                onClick={onDelete}
                                loading={loading}
                            />

                            <CustomButton
                                text="Cancel"
                                color="white"
                                containerClassName="w-fit cursor-pointer flex text-nowrap"
                                onClick={handleClose}
                            />
                        </div>
                    </div>
                </div>

                <div
                    className="absolute inset-0"
                    onClick={handleClose}
                />
            </div>

            {/* Mobile */}
            <div className="flex md:hidden fixed inset-0 z-[10002]">
                <div
                    className="absolute inset-0 bg-black/70"
                    onClick={handleClose}
                />

                <div
                    className={`relative z-10 mt-auto w-full dark:bg-gray-900 bg-white rounded-t-[20px] px-5 py-3 flex flex-col gap-4
                    ${isClosing ? "animate-slideDown" : "animate-slideUp"}`}
                    onClick={(e) => e.stopPropagation()}
                >
                    <div
                        className="self-center w-8 h-1 bg-gray-400 dark:bg-gray-600 rounded-full mb-4 cursor-pointer"
                        onClick={handleClose}
                    />

                    <div className="flex flex-col items-center gap-4">
                        <Image
                            src={imagesAddresses.icons.deny}
                            alt="delete"
                            width={60}
                            height={60}
                        />

                        <p className="dark:text-gray-400 text-gray-600 text-center text-sm">
                            Are you sure you want to delete this {itemType}?
                        </p>

                        <CustomButton
                            text="delete"
                            color="red1"
                            containerClassName="w-full cursor-pointer flex text-nowrap"
                            onClick={onDelete}
                            loading={loading}
                        />

                        <CustomButton
                            text="Cancel"
                            color="white"
                            containerClassName="w-full cursor-pointer flex text-nowrap"
                            onClick={handleClose}
                        />
                    </div>
                </div>
            </div>
        </>
    );
};

export default DeleteAdminModal;