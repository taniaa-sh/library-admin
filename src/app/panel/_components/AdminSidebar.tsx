"use client";

import { menuItems } from "@/utils/adminMenuItems";
import imagesAddresses from "@/utils/imageAddresses";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import AdminLogoutModal from "./AdminLogoutModal";

interface PropsType {
    adminName: string;
    adminEmail: string;
}

const AdminSidebar = (props: PropsType) => {
    const pathname = usePathname();
    const [showLogoutModal, setShowLogoutModal] = useState(false);

    return (
        <>
            {
                showLogoutModal && (
                    <AdminLogoutModal
                        setShowLogoutModal={setShowLogoutModal}
                    />
                )
            }
            <div className="
            hidden lg:flex lg:fixed w-[280px] 
            bg-white dark:bg-[#0d1b3b]
            border border-light-400 dark:border-dark-400
            flex-col h-[calc(100vh-124px)] 
            justify-between items-center 
            !min-h-screen overflow-y-auto p-4
            transition-all text-black overflow-x-hidden
        ">
                <div className="w-full">
                    {/* LOGO */}
                    <div className="flex flex-col gap-4 mb-6">
                        <Image
                            src={imagesAddresses.images.adminLogo}
                            alt="logo"
                            width={163}
                            height={77}
                            className="brightness-90 dark:hidden"
                        />
                        <Image
                            src={imagesAddresses.icons.adminLogoWhite}
                            alt="logo"
                            width={163}
                            height={77}
                            className="brightness-90 dark:block hidden"
                        />
                    </div>

                    {/* MENU */}
                    <nav className="flex flex-col gap-3 w-full">
                        {menuItems.map((item) => {
                            const isActive = pathname === item.link;

                            return (
                                <Link
                                    key={item.id}
                                    href={item.link}
                                    className={`flex items-center gap-3 !p-4 rounded-xl transition-all ${isActive
                                        ? "bg-primary-admin !text-white font-semibold"
                                        : "hover:bg-light-400 dark:hover:bg-dark-400 text-gray-700 dark:!text-white"
                                        }`}
                                >
                                    <Image
                                        src={isActive ? item.activeImage : item.image}
                                        alt={item.title}
                                        width={24}
                                        height={24}
                                    />
                                    <span>{item.title}</span>
                                </Link>
                            );
                        })}
                    </nav>
                </div>

                {/* PROFILE */}
                <div
                    className="
                    flex gap-2 items-center 
                    border-2 border-light-400 dark:border-dark-400
                    rounded-xl py-[10px] px-3
                    bg-white dark:bg-dark-400
                    cursor-pointer transition-all overflow-x-hidden
                "
                >
                    <div className="
    w-10 h-10 min-w-10
    rounded-full
    bg-primary-admin
    text-white
    flex items-center justify-center
    font-semibold text-lg
    uppercase
">
                        {props.adminName?.trim()?.charAt(0) || "A"}
                    </div>
                    <div className="flex flex-col gap-1">
                        <div className="flex items-center justify-between">
                            <p className="font-medium text-base text-dark-400 dark:text-white">
                                {props.adminName}
                            </p>
                            <Image
                                src={imagesAddresses.icons.logout}
                                alt="logout"
                                width={20}
                                height={20}
                                className="cursor-pointer"
                                onClick={() => setShowLogoutModal(true)}
                            />
                        </div>
                        <p className="font-normal text-sm text-[#8D8D8D] dark:text-gray-400">
                            {props.adminEmail}
                        </p>
                    </div>

                </div>
            </div>
        </>
    );
};

export default AdminSidebar;
