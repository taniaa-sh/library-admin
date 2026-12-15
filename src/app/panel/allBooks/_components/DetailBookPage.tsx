
'use client';

import imagesAddresses from '@/utils/imageAddresses';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import SiteUrls from '@/utils/routs';
import { useRef, useState } from 'react';
import CustomButton from '@/components/CustomButton';
import PdfPreviewModal from '@/components/PdfPreviewModal';

interface Book {
    _id: string;
    id: number;
    title: string;
    author: string;
    genre: string;
    bookVideo: string;
    bookPrimaryColor: string;
    bookImage: string;
    totalNumberOfBooks: number;
    description: string;
    bookPdf: string;
    createdAt: string;
    updatedAt: string;
}

interface Props {
    data: Book;
}

const DetailBookPage = ({ data }: Props) => {
    const router = useRouter();
    const videoRef = useRef<HTMLVideoElement>(null);

    const [isPlaying, setIsPlaying] = useState(false);
    const [hasStarted, setHasStarted] = useState(false);
    const [showPdfModal, setShowPdfModal] = useState(false);

    const handleViewPdf = () => {
        setShowPdfModal(true);
    };

    const togglePlay = async () => {
        const video = videoRef.current;

        if (!video) return;

        if (video.paused) {
            try {
                await video.play();
                setHasStarted(true);
            } catch (error) {
                console.error('Video playback failed:', error);
            }
        } else {
            video.pause();
        }
    };

    const formattedDate = data.createdAt
        ? new Date(data.createdAt).toLocaleDateString('en-GB')
        : '-';

    return (
        <>
            {showPdfModal && (
                <PdfPreviewModal
                    setShowPdfModal={setShowPdfModal}
                    pdfUrl={data.bookPdf || ''}
                />
            )}

            <div className="mx-auto mt-[90px] flex w-full max-w-[1500px] flex-col gap-7 p-4 pb-10 sm:p-6 lg:gap-8">

                {/* Page Header */}
                <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-400 dark:text-gray-500">
                        <span>Library</span>
                        <span>/</span>
                        <span>Books</span>
                        <span>/</span>
                        <span className="text-blue-600 dark:text-blue-400">
                            Book Details
                        </span>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h1 className="text-xl font-bold text-dark-400 dark:text-white sm:text-2xl">
                                Book Details
                            </h1>
                            <p className="mt-1 text-xs text-slate-500 dark:text-gray-400 sm:text-sm">
                                View and manage your book information
                            </p>
                        </div>

                        <span className="rounded-lg border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-600 dark:border-blue-900/50 dark:bg-blue-900/20 dark:text-blue-400">
                            Book ID: #{data.id}
                        </span>
                    </div>
                </div>

                {/* Main Book Information */}
                <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-dark-300 dark:bg-dark-400">

                    <div className="h-1 w-full bg-gradient-to-r from-blue-500 via-blue-400 to-transparent" />

                    <div className="flex flex-col gap-6 p-5 sm:p-7 lg:flex-row lg:items-center lg:gap-10">

                        {/* Book Cover */}
                        <div
                            className="relative flex min-h-[260px] w-full shrink-0 items-center justify-center overflow-hidden rounded-xl p-8 sm:min-h-[300px] lg:w-[250px]"
                            style={{
                                backgroundColor: `${data.bookPrimaryColor || '#64748b'}1A`,
                            }}
                        >
                            <div
                                className="absolute inset-0 opacity-30"
                                style={{
                                    background: `radial-gradient(circle at center, ${data.bookPrimaryColor || '#64748b'}40, transparent 70%)`,
                                }}
                            />

                            {data.bookImage ? (
                                <Image
                                    src={data.bookImage}
                                    alt={data.title}
                                    width={220}
                                    height={260}
                                    unoptimized
                                    className="relative z-10 max-h-[250px] w-auto rounded-md object-contain shadow-xl transition-transform duration-300 hover:scale-105"
                                />
                            ) : (
                                <Image
                                    src={imagesAddresses.images.book2}
                                    alt="Book"
                                    width={180}
                                    height={190}
                                    className="relative z-10 object-contain"
                                />
                            )}
                        </div>

                        {/* Book Details */}
                        <div className="flex min-w-0 flex-1 flex-col gap-5">

                            <div className="flex flex-wrap items-center gap-2">
                                <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-600 dark:bg-blue-900/20 dark:text-blue-400">
                                    {data.genre || 'Uncategorized'}
                                </span>

                                <span className="rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-500 dark:bg-dark-300 dark:text-gray-400">
                                    Library Collection
                                </span>
                            </div>

                            <div className="space-y-2">
                                <h2 className="break-words text-xl font-bold leading-relaxed text-dark-400 dark:text-white sm:text-2xl lg:text-3xl">
                                    {data.title}
                                </h2>

                                <p className="text-sm text-slate-500 dark:text-gray-400 sm:text-base">
                                    Written by{' '}
                                    <span className="font-semibold text-dark-200 dark:text-gray-200">
                                        {data.author}
                                    </span>
                                </p>
                            </div>

                            {/* Book Statistics */}
                            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">

                                <div className="rounded-xl border border-gray-100 bg-gray-50 p-3 dark:border-dark-300 dark:bg-dark-300/50">
                                    <div className="mb-2 flex items-center gap-2">
                                        <span className="flex size-8 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/30">
                                            <Image
                                                src={imagesAddresses.icons.greenBook}
                                                alt=""
                                                width={17}
                                                height={17}
                                                className=""
                                            />
                                        </span>
                                    </div>

                                    <p className="text-lg font-bold tabular-nums text-dark-400 dark:text-white">
                                        {data.totalNumberOfBooks ?? 0}
                                    </p>

                                    <p className="mt-1 text-[11px] text-slate-500 dark:text-gray-400 sm:text-xs">
                                        Available Copies
                                    </p>
                                </div>

                                <div className="rounded-xl border border-gray-100 bg-gray-50 p-3 dark:border-dark-300 dark:bg-dark-300/50">
                                    <div className="mb-2 flex items-center gap-2">
                                        <span className="flex size-8 items-center justify-center rounded-lg bg-purple-100 dark:bg-purple-900/30">
                                            <Image
                                                src={imagesAddresses.icons.calendar}
                                                alt=""
                                                width={17}
                                                height={17}
                                                className="dark:invert"
                                            />
                                        </span>
                                    </div>

                                    <p className="text-base font-bold tabular-nums text-dark-400 dark:text-white">
                                        {formattedDate}
                                    </p>

                                    <p className="mt-1 text-[11px] text-slate-500 dark:text-gray-400 sm:text-xs">
                                        Created At
                                    </p>
                                </div>

                                <div className="col-span-2 rounded-xl border border-gray-100 bg-gray-50 p-3 dark:border-dark-300 dark:bg-dark-300/50 sm:col-span-1">
                                    <div className="mb-2 flex items-center gap-2">
                                        <span className="flex size-8 items-center justify-center rounded-lg bg-amber-100 dark:bg-amber-900/30">
                                            <span className="text-xs font-bold text-amber-600 dark:text-amber-400">
                                                #
                                            </span>
                                        </span>
                                    </div>

                                    <p className="text-lg font-bold tabular-nums text-dark-400 dark:text-white">
                                        {data.id}
                                    </p>

                                    <p className="mt-1 text-[11px] text-slate-500 dark:text-gray-400 sm:text-xs">
                                        Book ID
                                    </p>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex flex-wrap items-center gap-3 pt-1">
                                <CustomButton
                                    text="Edit Book"
                                    iconAddress={imagesAddresses.icons.whiteEdit}
                                    iconPosition="right"
                                    color="blue"
                                    containerClassName="!w-full cursor-pointer sm:!w-auto sm:min-w-[180px]"
                                    onClick={() =>
                                        router.push(`${SiteUrls.adminEditBook}?id=${data.id}`)
                                    }
                                />

                                {data.bookPdf && (
                                    <button
                                        type="button"
                                        onClick={handleViewPdf}
                                        className="
                                            flex w-full items-center justify-center gap-2
                                            rounded-xl border border-gray-200
                                            bg-white px-5 py-3
                                            text-sm font-semibold text-dark-300
                                            transition-all duration-200
                                            hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600
                                            dark:border-dark-200 dark:bg-dark-300
                                            dark:text-gray-200 dark:hover:border-blue-500
                                            dark:hover:bg-blue-900/20 dark:hover:text-blue-400
                                            sm:w-auto
                                        "
                                    >
                                        <Image
                                            src={imagesAddresses.icons.eyeBlack}
                                            alt=""
                                            width={19}
                                            height={19}
                                            className="dark:hidden"
                                        />
                                        <Image
                                            src={imagesAddresses.icons.eyeWhite}
                                            alt=""
                                            width={19}
                                            height={19}
                                            className="hidden dark:block"
                                        />
                                        Preview PDF
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Description & Video */}
                <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">

                    {/* Summary */}
                    <div className="flex min-w-0 flex-col self-start overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-dark-300 dark:bg-dark-400">

                        <div className="flex items-center gap-3 border-b border-gray-100 px-5 py-4 dark:border-dark-300 sm:px-6">
                            <div className="flex size-10 items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-900/20">
                                <Image
                                    src={imagesAddresses.icons.greenBook}
                                    alt=""
                                    width={20}
                                    height={20}
                                    className=""
                                />
                            </div>

                            <div>
                                <h3 className="text-sm font-bold text-dark-400 dark:text-white sm:text-base">
                                    Book Summary
                                </h3>
                                <p className="mt-0.5 text-[11px] text-slate-400 dark:text-gray-500">
                                    About this book
                                </p>
                            </div>
                        </div>

                        <div className="p-5 sm:p-6">
                            {data.description ? (
                                <p className="text-justify text-sm leading-8 text-slate-600 dark:text-gray-300 sm:text-base">
                                    {data.description}
                                </p>
                            ) : (
                                <div className="flex flex-col items-center justify-center gap-3 py-10 text-center">
                                    <span className="flex size-12 items-center justify-center rounded-full bg-gray-100 dark:bg-dark-300">
                                        <Image
                                            src={imagesAddresses.icons.greenBook}
                                            alt=""
                                            width={22}
                                            height={22}
                                            className="opacity-50"
                                        />
                                    </span>

                                    <p className="text-sm text-slate-400 dark:text-gray-500">
                                        No description available.
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Video */}
                    <div className="flex min-w-0 flex-col self-start overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-dark-300 dark:bg-dark-400">

                        <div className="flex items-center gap-3 border-b border-gray-100 px-5 py-4 dark:border-dark-300 sm:px-6">
                            <div className="flex size-10 items-center justify-center rounded-xl bg-purple-50 dark:bg-purple-900/20">
                                <span className="text-lg text-purple-600 dark:text-purple-400">
                                    ▶
                                </span>
                            </div>

                            <div>
                                <h3 className="text-sm font-bold text-dark-400 dark:text-white sm:text-base">
                                    Book Video
                                </h3>
                                <p className="mt-0.5 text-[11px] text-slate-400 dark:text-gray-500">
                                    Watch book introduction
                                </p>
                            </div>
                        </div>

                        <div className="p-5 sm:p-6">
                            {data.bookVideo ? (
                                <div className="relative w-full overflow-hidden rounded-xl bg-black">
                                    <video
                                        ref={videoRef}
                                        poster={data.bookImage || undefined}
                                        src={data.bookVideo}
                                        onPlay={() => setIsPlaying(true)}
                                        onPause={() => setIsPlaying(false)}
                                        onEnded={() => {
                                            setIsPlaying(false);
                                            setHasStarted(false);
                                        }}
                                        controls
                                        playsInline
                                        className="aspect-video max-h-[350px] w-full cursor-pointer object-contain"
                                    />

                                    {!isPlaying && !hasStarted && (
                                        <button
                                            type="button"
                                            onClick={togglePlay}
                                            aria-label="Play video"
                                            className="
                                                absolute inset-0 z-10
                                                flex cursor-pointer items-center justify-center
                                                bg-black/25 transition-colors
                                                hover:bg-black/40
                                            "
                                        >
                                            <span className="
                                                flex size-[68px] items-center justify-center
                                                rounded-full border border-white/40
                                                bg-white/20 pl-1 text-white
                                                shadow-xl backdrop-blur-md
                                                transition-transform duration-300
                                                hover:scale-110
                                            ">
                                                <Image
                                                    src={imagesAddresses.icons.playWhite}
                                                    alt=""
                                                    width={30}
                                                    height={30}
                                                />
                                            </span>
                                        </button>
                                    )}
                                </div>
                            ) : (
                                <div className="flex aspect-video w-full flex-col items-center justify-center gap-3 rounded-xl bg-gray-50 dark:bg-dark-300/50">
                                    <span className="flex size-14 items-center justify-center rounded-2xl bg-gray-100 dark:bg-dark-300">
                                        <span className="text-2xl text-gray-400">
                                            ▶
                                        </span>
                                    </span>

                                    <p className="text-sm font-medium text-slate-400 dark:text-gray-500">
                                        No video available
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default DetailBookPage;
