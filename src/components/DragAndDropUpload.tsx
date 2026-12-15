
"use client";

import imagesAddresses from "@/utils/imageAddresses";
import Image from "next/image";
import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import CustomButton from "./CustomButton";
import showToast from "@/utils/toast";
import PdfPreviewModal from "./PdfPreviewModal";

type DragAndDropUploadProps = {
    onChange: (file: File | null) => void;
    type?: "image" | "video" | "pdf";
    preview?: string;
    error?: string;
    shakeTrigger?: number;
};

const DragAndDropUpload = ({
    onChange,
    type = "image",
    preview,
    error,
    shakeTrigger,
}: DragAndDropUploadProps) => {
    const [previewUrl, setPreviewUrl] = useState<string | null>(preview || null);
    const [fileName, setFileName] = useState<string | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [showPdfModal, setShowPdfModal] = useState(false);

    const inputRef = useRef<HTMLInputElement | null>(null);

    useEffect(() => {
        return () => {
            if (previewUrl?.startsWith("blob:")) {
                URL.revokeObjectURL(previewUrl);
            }
        };
    }, [previewUrl]);

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(false);

        const file = e.dataTransfer.files[0];
        if (file) handleFile(file);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) handleFile(file);
    };

    const handleFile = (file: File) => {
        if (type === "image" && !file.type.startsWith("image/")) {
            showToast("Please select an image file", "error", true);
            return;
        }

        if (type === "video" && !file.type.startsWith("video/")) {
            showToast("Please select a video file", "error", true);
            return;
        }

        if (type === "pdf" && file.type !== "application/pdf") {
            showToast("Please select a pdf file", "error", true);
            return;
        }

        if (previewUrl?.startsWith("blob:")) {
            URL.revokeObjectURL(previewUrl);
        }

        const url = URL.createObjectURL(file);

        setPreviewUrl(url);
        setFileName(file.name);
        onChange(file);
    };

    const handleRemoveFile = (e: React.MouseEvent) => {
        e.stopPropagation();

        if (previewUrl?.startsWith("blob:")) {
            URL.revokeObjectURL(previewUrl);
        }

        setPreviewUrl(null);
        setFileName(null);

        if (inputRef.current) {
            inputRef.current.value = "";
        }

        onChange(null);
    };

    const fileTypeLabel =
        type === "image" ? "image" : type === "video" ? "video" : "PDF";

    return (
        <>
            {showPdfModal && (
                <PdfPreviewModal
                    setShowPdfModal={setShowPdfModal}
                    pdfUrl={previewUrl || ""}
                />
            )}

            <motion.div
                animate={error ? { x: [0, -5, 5, -5, 5, 0] } : { x: 0 }}
                key={shakeTrigger}
                transition={{ duration: 0.4 }}
                className="w-full"
            >
                {/* Drop Zone */}
                <div
                    className={`
                        group relative mt-1 flex w-full cursor-pointer
                        flex-col items-center justify-center overflow-hidden
                        rounded-2xl border-2 border-dashed p-5
                        transition-all duration-300 sm:p-7
                        bg-light-600 dark:bg-dark-400
                        ${isDragging
                            ? "border-blue-500 bg-blue-50"
                            : "border-gray-300 hover:border-blue-400"
                        }
                    `}
                    onClick={() => inputRef.current?.click()}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                >
                    <div className="flex w-full flex-col items-center gap-4 text-center">
                        <div className="flex size-14 items-center justify-center rounded-2xl bg-transparent transition-all duration-300 group-hover:scale-105">
                            <Image
                                src={imagesAddresses.icons.upload}
                                alt="upload"
                                width={27}
                                height={27}
                            />
                        </div>

                        <div className="space-y-1.5">
                            <p className="text-sm font-semibold text-gray-700 dark:text-white sm:text-base">
                                Upload a {fileTypeLabel}
                            </p>

                            <p className="text-xs text-slate-500 dark:text-white sm:text-sm">
                                Drag and drop your file here, or browse to select one
                            </p>
                        </div>

                        <div onClick={(e) => e.stopPropagation()}>
                            <CustomButton
                                text="Browse to Upload"
                                color="blue"
                                containerClassName="cursor-pointer"
                                onClick={() => inputRef.current?.click()}
                            />
                        </div>
                    </div>

                    <input
                        type="file"
                        accept={
                            type === "image"
                                ? "image/*"
                                : type === "video"
                                    ? "video/*"
                                    : "application/pdf"
                        }
                        ref={inputRef}
                        onChange={handleFileChange}
                        className="hidden"
                    />
                </div>

                {/* Preview */}
                {previewUrl && (
                    <div className="mt-4 flex w-full flex-col items-center justify-between gap-4 rounded-2xl border border-[#7286dd] bg-light-600 p-4 dark:bg-dark-400 sm:flex-row sm:p-5">
                        {type === "image" ? (
                            <div className="flex w-full min-w-0 flex-col gap-4 sm:flex-row sm:items-center">
                                <div className="flex min-w-0 items-center gap-3">
                                    <Image
                                        src={previewUrl}
                                        alt="preview"
                                        width={80}
                                        height={80}
                                        unoptimized
                                        className="size-20 shrink-0 rounded-xl border border-gray-200 object-cover shadow-sm dark:border-gray-600"
                                    />

                                    <p className="min-w-0 break-all text-sm font-medium text-gray-700 dark:text-white">
                                        {fileName || "Selected image"}
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    aria-label="Remove image"
                                    onClick={handleRemoveFile}
                                    className="flex size-10 shrink-0 items-center justify-center self-center rounded-xl transition-colors hover:bg-red-100 dark:hover:bg-red-900/30"
                                >
                                    <Image
                                        src={imagesAddresses.icons.delete}
                                        alt=""
                                        width={22}
                                        height={22}
                                    />
                                </button>
                            </div>
                        ) : type === "video" ? (

                            <div className="flex w-full justify-center">
                                <div className="group relative w-full overflow-hidden rounded-2xl border border-gray-200 bg-black shadow-sm dark:border-gray-600 sm:max-w-lg">

                                    <video
                                        src={previewUrl}
                                        controls
                                        className="max-h-80 w-full object-contain"
                                    />

                                    <button
                                        type="button"
                                        aria-label="Remove video"
                                        onClick={handleRemoveFile}
                                        className="
                absolute right-3 top-3 z-10
                flex size-10 items-center justify-center
                rounded-xl border border-white/20
                bg-transparent text-white shadow-lg
                backdrop-blur-md
                transition-all duration-200
                hover:scale-105
                active:scale-95
            "
                                    >
                                        <Image
                                            src={imagesAddresses.icons.delete}
                                            alt=""
                                            width={20}
                                            height={20}
                                        />
                                    </button>
                                </div>
                            </div>

                        ) : (
                            <div className="flex w-full min-w-0 items-center justify-between gap-3">
                                <div className="flex min-w-0 items-center gap-3">
                                    <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 dark:bg-dark-300">
                                        <span className="text-xs font-bold text-blue-600 dark:text-white">
                                            PDF
                                        </span>
                                    </div>

                                    <p className="min-w-0 break-all text-sm font-medium text-gray-700 dark:text-white">
                                        {fileName || "Selected PDF"}
                                    </p>
                                </div>

                                <div className="flex shrink-0 items-center gap-1">
                                    <button
                                        type="button"
                                        aria-label="Preview PDF"
                                        onClick={() => setShowPdfModal(true)}
                                        className="flex size-10 items-center justify-center rounded-xl transition-colors hover:bg-gray-200 dark:hover:bg-gray-600"
                                    >
                                        <Image
                                            src={imagesAddresses.icons.eyeWhite}
                                            alt=""
                                            width={22}
                                            height={22}
                                            className="hidden dark:block"
                                        />

                                        <Image
                                            src={imagesAddresses.icons.eyeBlack}
                                            alt=""
                                            width={22}
                                            height={22}
                                            className="block dark:hidden"
                                        />
                                    </button>

                                    <button
                                        type="button"
                                        aria-label="Remove PDF"
                                        onClick={handleRemoveFile}
                                        className="flex size-10 items-center justify-center rounded-xl transition-colors hover:bg-red-100 dark:hover:bg-red-900/30"
                                    >
                                        <Image
                                            src={imagesAddresses.icons.delete}
                                            alt=""
                                            width={22}
                                            height={22}
                                        />
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* Error */}
                {error && !previewUrl && (
                    <p className="mt-2 text-xs text-red-500 sm:text-sm">
                        {error}
                    </p>
                )}
            </motion.div>
        </>
    );
};

export default DragAndDropUpload;
