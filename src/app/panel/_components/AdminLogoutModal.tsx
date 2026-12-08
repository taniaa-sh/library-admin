
"use client";

import CustomButton from "@/components/CustomButton";
import imagesAddresses from "@/utils/imageAddresses";
import SiteUrls from "@/utils/routs";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface LogoutModalProps {
    setShowLogoutModal: React.Dispatch<React.SetStateAction<boolean>>;
}

const AdminLogoutModal = ({ setShowLogoutModal }: LogoutModalProps) => {
    const router = useRouter();

    const [isClosing, setIsClosing] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleClose = () => {
        if (isLoading) return;

        setIsClosing(true);
        setTimeout(() => setShowLogoutModal(false), 250);
    };

    const handleLogout = async () => {
        if (isLoading || isClosing) return;

        setIsLoading(true);

        try {
            const response = await fetch("/api/auth/logout", {
                method: "POST",
                cache: "no-store",
            });

            if (!response.ok) {
                throw new Error("Logout failed");
            }

            setShowLogoutModal(false);

            router.replace(SiteUrls.adminLogin);
            router.refresh();

        } catch (error) {
            console.error("Logout error:", error);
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
                <div className="w-[450px] z-10 flex flex-col gap-4 dark:bg-gray-900 bg-white rounded-xl p-6 border border-gray-700 shadow-lg">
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
                        className="cursor-pointer self-end dark:flex hidden"
                        onClick={handleClose}
                    />

                    <div className="flex flex-col items-center gap-4">
                        <Image
                            src={imagesAddresses.icons.deny}
                            alt="logout"
                            width={70}
                            height={70}
                        />

                        <p className="text-xl font-semibold dark:text-white text-gray-900 text-center">
                            Logout
                        </p>

                        <p className="dark:text-gray-400 text-gray-600 text-center text-sm">
                            Are you sure you want to logout? You will need to login again to access your account.
                        </p>

                        <div className="w-full flex gap-2 justify-start">
                            <CustomButton
                                text={isLoading ? "Logging out..." : "Logout"}
                                color="red1"
                                containerClassName="w-fit cursor-pointer flex text-nowrap"
                                onClick={handleLogout}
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
                            alt="logout"
                            width={60}
                            height={60}
                        />

                        <p className="text-lg font-semibold dark:text-white text-gray-900 text-center">
                            Logout
                        </p>

                        <p className="dark:text-gray-400 text-gray-600 text-center text-sm">
                            Are you sure you want to logout? You will need to login again to access your account.
                        </p>

                        <CustomButton
                            text={isLoading ? "Logging out..." : "Logout"}
                            color="red1"
                            containerClassName="w-full cursor-pointer flex text-nowrap"
                            onClick={handleLogout}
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

export default AdminLogoutModal;
