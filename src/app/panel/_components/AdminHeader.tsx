"use client";

import useDarkMode from "@/app/hooks/useDarkModeAdmin";
import { menuItems } from "@/utils/adminMenuItems";
import imagesAddresses from "@/utils/imageAddresses";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AdminLogoutModal from "./AdminLogoutModal";
import CustomButton from "@/components/CustomButton";

interface PropsType {
    adminName: string;
    adminEmail: string;
}

const AdminHeader = (props: PropsType) => {
    const router = useRouter();
    const [isOpenSidebar, setIsOpenSidebar] = useState(false);
    const [showLogoutModal, setShowLogoutModal] = useState(false);
    const { isDarkAdmin, toggleTheme } = useDarkMode();
    const pathname = usePathname();

    const urlsWithBack = [
        "/admin/allBooks/detail",
        "/admin/allBooks/edit",
        "/admin/allBooks/add",
    ];

    const shouldShowBackButton = urlsWithBack.some((url) =>
        pathname.startsWith(url)
    );

    const handleGoBack = () => {
        router.back();
    };

    useEffect(() => {
        if (isOpenSidebar) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }

        return () => {
            document.body.style.overflow = "";
        };
    }, [isOpenSidebar]);

    useEffect(() => {
        if (isOpenSidebar) {
            window.history.pushState({ sidebar: true }, "");
        }
    }, [isOpenSidebar]);

    useEffect(() => {
        const handlePopState = () => {
            if (isOpenSidebar) {
                setIsOpenSidebar(false);
            }
        };

        window.addEventListener("popstate", handlePopState);
        return () => window.removeEventListener("popstate", handlePopState);
    }, [isOpenSidebar]);

    return (
        <>
            {
                showLogoutModal && (
                    <AdminLogoutModal
                        setShowLogoutModal={setShowLogoutModal}
                    />
                )
            }
            <div className="w-full flex flex-col gap-4 fixed bg-white dark:bg-[#0d1b3b] p-6 !shadow-md z-50 transition-all border-b-[0.5px] border-gray-300 dark:border-gray-700">
                <div className="flex items-center gap-8 w-full">
                    <div className="flex flex-col">
                        <Image
                            src={isOpenSidebar ? imagesAddresses.icons.arrowLeft : imagesAddresses.icons.hamburgerMenu}
                            alt="logo"
                            width={24}
                            height={24}
                            className="lg:hidden cursor-pointer dark:hidden"
                            onClick={() => setIsOpenSidebar(!isOpenSidebar)}
                        />
                        <Image
                            src={isOpenSidebar ? imagesAddresses.icons.arrowLeftWhite : imagesAddresses.icons.hamburgerMenuWhite}
                            alt="logo"
                            width={24}
                            height={24}
                            className="lg:hidden cursor-pointer hidden dark:block lg:dark:hidden"
                            onClick={() => setIsOpenSidebar(!isOpenSidebar)}
                        />
                        <AnimatePresence>
                            {isOpenSidebar && (
                                <motion.div
                                    key="overlay"
                                    className="lg:hidden flex fixed top-20 items-center justify-center inset-0 w-full h-full z-50"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.25 }}
                                >
                                    {/* Overlay */}
                                    <motion.div
                                        className="absolute inset-0 bg-black/40 dark:bg-gray-600/40 cursor-pointer"
                                        onClick={() => setIsOpenSidebar(false)}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.25 }}
                                    />

                                    {/* Sidebar */}
                                    <motion.div
                                        key="sidebar"
                                        className="fixed xl:hidden top-[81px] left-0 p-5 flex flex-col gap-2 w-[280px] bottom-0 justify-between z-50 bg-white dark:bg-dark-500 shadow-2xl"
                                        initial={{ x: "-100%" }}
                                        animate={{ x: 0 }}
                                        exit={{ x: "-100%" }}
                                        transition={{
                                            type: "spring",
                                            stiffness: 80,
                                            damping: 16
                                        }}
                                    >
                                        <div className="flex-1 overflow-y-auto">
                                            {menuItems.map((item) => {
                                                const isActive = pathname === item.link;
                                                return (
                                                    <Link
                                                        key={item.id}
                                                        href={item.link}
                                                        onClick={() => setIsOpenSidebar(false)}
                                                        className={`flex items-center gap-3 p-4 rounded-xl transition-all !mb-1
                                                    ${isActive
                                                                ? "bg-primary-admin !text-white font-semibold"
                                                                : "hover:bg-light-400 dark:hover:bg-dark-400 !text-gray-700 dark:!text-white"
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
                                        </div>

                                        {/* PROFILE */}
                                        <div className="flex gap-2 items-center border-2 border-light-400 dark:border-dark-400 rounded-lg py-[10px] px-3 cursor-pointer overflow-x-hidden">
                                            <div className="
                                            w-8 h-8 min-w-8
                                            rounded-full
                                            bg-primary-admin
                                            text-white
                                            flex items-center justify-center
                                            font-semibold text-xs
                                            uppercase">
                                                {props.adminName?.trim()?.charAt(0) || "A"}
                                            </div>
                                            <div className="flex flex-col gap-1">
                                                <div className="flex items-center justify-between">
                                                    <p className="font-medium text-xs lg:text-base text-dark-400 dark:text-gray-100">{props.adminName}</p>
                                                    <Image
                                                        src={imagesAddresses.icons.logout}
                                                        alt="logout"
                                                        width={20}
                                                        height={20}
                                                        className="cursor-pointer"
                                                        onClick={() => {
                                                            setShowLogoutModal(true)
                                                            setIsOpenSidebar(false)
                                                        }}
                                                    />
                                                </div>
                                                <p className="font-normal text-xs lg:text-sm text-[#8D8D8D] dark:text-gray-400">{props.adminEmail}</p>
                                            </div>
                                        </div>
                                    </motion.div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                    </div>

                    <div className="w-full flex items-center justify-between">
                        {/* TEXT SECTION */}
                        <div className="flex flex-col gap-[6px]">
                            <p className="font-semibold text-lg lg:text-2xl text-dark-500 dark:text-white">
                                Welcome, {props.adminName}
                            </p>
                            <p className="font-normal text-xs lg:text-base text-slate-500 dark:text-slate-300">
                                Monitor all of your projects here
                            </p>
                        </div>
                        <div className="flex items-center gap-2 !shrink-0 lg:mr-80">
                            {/* <input
                                className="
                               hidden md:block
                               p-3 rounded-lg
                               placeholder-gray-400 dark:placeholder-gray-500
                               border border-gray-300 dark:border-gray-600
                               bg-white dark:bg-dark-400
                               text-black dark:text-white
                               w-[220px] md:w-[280px] lg:w-[300px]
                               transition-all
                               "
                                type="text"
                                placeholder="Search users, books by title, author, or genre."
                            /> */}

                            <Image
                                src={isDarkAdmin ? imagesAddresses.icons.darkLightMode2 : imagesAddresses.icons.darkLightMode}
                                alt="Toggle Theme"
                                width={25}
                                height={25}
                                className="cursor-pointer brightness-90 hover:brightness-110 shrink-0"
                                onClick={toggleTheme}
                            />
                            {shouldShowBackButton && (
                                <>
                                    <CustomButton
                                        text=""
                                        iconAddress={imagesAddresses.icons.arrowRight}
                                        iconPosition="left"
                                        color="white"
                                        containerClassName="cursor-pointer !w-fit dark:hidden"
                                        onClick={handleGoBack}
                                    />
                                    <CustomButton
                                        text=""
                                        iconAddress={imagesAddresses.icons.arrowRightWhite}
                                        iconPosition="left"
                                        color="white"
                                        containerClassName="cursor-pointer !w-fit hidden dark:flex text-nowrap"
                                        onClick={handleGoBack}
                                    />
                                </>
                            )}

                        </div>

                    </div>
                </div>
                {/* <input
                    className="md:hidden block p-2 rounded-lg placeholder-gray-400 dark:placeholder-gray-500 border border-gray-300 dark:border-gray-600 bg-white dark:bg-dark-400 text-black dark:text-whitew-full md:w-[280px] lg:w-[300px] transition-all"
                    type="text"
                    placeholder="Search..."
                /> */}
            </div>
        </>
    );
};

export default AdminHeader;
