"use client";

import CustomButton from "@/components/CustomButton";
import imagesAddresses from "@/utils/imageAddresses";
import Image from "next/image";
import { useEffect, useState } from "react";

interface BlockReasonModalProps {
    setShowBlockReasonModal: React.Dispatch<React.SetStateAction<boolean>>;
    onSubmit: (reason: string) => void | Promise<void>;
}

const BlockReasonModal = ({
    setShowBlockReasonModal,
    onSubmit,
}: BlockReasonModalProps) => {
    const [reason, setReason] = useState("");
    const [isClosing, setIsClosing] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleClose = () => {
        if (isLoading || isClosing) return;

        setIsClosing(true);
        setTimeout(() => {
            setShowBlockReasonModal(false);
        }, 250);
    };

    const handleSubmit = async () => {
        const trimmedReason = reason.trim();

        if (!trimmedReason || isLoading) return;

        setIsLoading(true);

        try {
            await onSubmit(trimmedReason);
            handleClose();
        } catch (error) {
            console.error("Failed to submit block reason:", error);
        } finally {
            setIsLoading(false);
        }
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
                <div className="w-[450px] z-10 flex flex-col gap-5 dark:bg-gray-900 bg-white rounded-xl p-6 border border-gray-700 shadow-lg">
                    <Image
                        src={imagesAddresses.icons.modalClose}
                        alt="close"
                        width={24}
                        height={24}
                        className="cursor-pointer self-end dark:hidden"
                        onClick={handleClose}
                    />

                    <Image
                        src={imagesAddresses.icons.modalCloseWhite}
                        alt="close"
                        width={24}
                        height={24}
                        className="cursor-pointer self-end hidden dark:flex"
                        onClick={handleClose}
                    />

                    <div className="flex flex-col items-center gap-4">
                        <Image
                            src={imagesAddresses.icons.deny}
                            alt="block"
                            width={65}
                            height={65}
                        />

                        <p className="text-xl font-semibold dark:text-white text-gray-900 text-center">
                            Block Reason
                        </p>

                        <p className="dark:text-gray-400 text-gray-600 text-center text-sm">
                            Please enter the reason for blocking this user.
                        </p>

                        <textarea
                            value={reason}
                            onChange={(e) => setReason(e.target.value)}
                            placeholder="Write the reason for blocking..."
                            maxLength={500}
                            rows={4}
                            disabled={isLoading}
                            className="w-full resize-none rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 p-3 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 outline-none focus:border-red-500 transition"
                        />

                        <div className="w-full flex justify-between items-center">
                            <span className="text-xs text-gray-400">
                                {reason.length}/500
                            </span>
                        </div>

                        <div className="w-full flex gap-2 justify-start">
                            <CustomButton
                                text={isLoading ? "Submitting..." : "Confirm Block"}
                                color="red1"
                                containerClassName="w-fit cursor-pointer flex text-nowrap"
                                onClick={handleSubmit}
                                isDisable={!reason.trim() || isLoading}
                            />

                            <CustomButton
                                text="Cancel"
                                color="white"
                                containerClassName="w-fit cursor-pointer flex text-nowrap"
                                onClick={handleClose}
                                isDisable={isLoading}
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
                    className={`relative z-10 mt-auto w-full dark:bg-gray-900 bg-white rounded-t-[20px] px-5 py-5 flex flex-col gap-4
                    ${isClosing ? "animate-slideDown" : "animate-slideUp"}`}
                    onClick={(e) => e.stopPropagation()}
                >
                    <div
                        className="self-center w-8 h-1 bg-gray-400 dark:bg-gray-600 rounded-full mb-3 cursor-pointer"
                        onClick={handleClose}
                    />

                    <div className="flex flex-col items-center gap-4">
                        <Image
                            src={imagesAddresses.icons.deny}
                            alt="block"
                            width={60}
                            height={60}
                        />

                        <p className="text-lg font-semibold dark:text-white text-gray-900 text-center">
                            Block Reason
                        </p>

                        <p className="dark:text-gray-400 text-gray-600 text-center text-sm">
                            Please enter the reason for blocking this user.
                        </p>

                        <textarea
                            value={reason}
                            onChange={(e) => setReason(e.target.value)}
                            placeholder="Write the reason for blocking..."
                            maxLength={500}
                            rows={4}
                            disabled={isLoading}
                            className="w-full resize-none rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 p-3 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 outline-none focus:border-red-500 transition"
                        />

                        <span className="self-end text-xs text-gray-400">
                            {reason.length}/500
                        </span>

                        <CustomButton
                            text={isLoading ? "Submitting..." : "Confirm Block"}
                            color="red1"
                            containerClassName="w-full cursor-pointer flex text-nowrap"
                            onClick={handleSubmit}
                            isDisable={!reason.trim() || isLoading}
                        />

                        <CustomButton
                            text="Cancel"
                            color="white"
                            containerClassName="w-full cursor-pointer flex text-nowrap"
                            onClick={handleClose}
                            isDisable={isLoading}
                        />
                    </div>
                </div>
            </div>
        </>
    );
};

export default BlockReasonModal;