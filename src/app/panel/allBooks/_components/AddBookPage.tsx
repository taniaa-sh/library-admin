'use client';

import { useEffect, useRef, useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { AxiosMethodEnum, BookFormInputs } from '@/utils/type';
import DragAndDropUpload from '../../../../components/DragAndDropUpload';
import { ChromePicker } from 'react-color';
import { motion } from 'framer-motion';
import CustomButton from '@/components/CustomButton';
import CustomInputSelect from '@/components/CustomInputSelect';
import showToast from '@/utils/toast';
import { Axios_Route } from '@/utils/axiosRoutes';
import { fetchData } from '@/utils/utils';
import { uploadToCloudinary } from '@/utils/cloudinary';
import { useRouter } from 'next/navigation';
import SiteUrls from '@/utils/routs';

const schema = yup.object({
    title: yup.string().required('Title is required'),
    author: yup.string().required('Author is required'),
    genre: yup.string().required('Genre is required'),
    bookVideo: yup.string().required('Book video is required'),
    bookPrimaryColor: yup.string().required('Book primary color is required'),
    bookImage: yup.string().required('Book image is required'),
    totalNumberOfBooks: yup.string().required('Total number of books is required'),
    description: yup.string().required('Description is required'),
    bookPdf: yup.string().required('Book pdf is required'),
}).required();

interface AddBookResponse {
    success?: boolean;
    message?: string;
    [key: string]: unknown;
}

const AddBookPage = () => {
    const [loading, setLoading] = useState(false);
    const [color, setColor] = useState('');
    const [showPicker, setShowPicker] = useState(false);
    const [shakeTrigger, setShakeTrigger] = useState(0);

    const textareaRef = useRef<HTMLTextAreaElement | null>(null);

    const MAX_LINES = 20;
    const LINE_HEIGHT = 24;
    const MAX_HEIGHT = MAX_LINES * LINE_HEIGHT;

    const [bookImageFile, setBookImageFile] = useState<File | null>(null);
    const [bookVideoFile, setBookVideoFile] = useState<File | null>(null);
    const [bookPdfFile, setBookPdfFile] = useState<File | null>(null);

    const router = useRouter();

    // Shared input styles
    const getInputClass = (hasError: boolean = false) => `
        w-full
        rounded-xl
        border
        px-4 py-3
        text-sm sm:text-base
        font-medium
        outline-none
        transition-all duration-300
        focus-visible:ring-2
        focus-visible:ring-offset-2
        focus-visible:ring-[#1565C0]
        focus-visible:ring-offset-white
        dark:focus-visible:ring-offset-[#201E1A]
        bg-light-600 dark:bg-dark-400
        text-[#17130F] dark:text-[#F8F2E6]
        border-[#E5DED2] dark:border-white/10
        placeholder:text-gray-400 dark:placeholder:text-gray-500
        hover:border-[#1565C0]/50 dark:hover:border-[#1565C0]/60
        ${hasError ? '!border-red-500 focus-visible:!ring-red-500' : ''}
    `;

    const handleDescriptionChange = (
        e: React.ChangeEvent<HTMLTextAreaElement>
    ) => {
        const el = textareaRef.current;
        if (!el) return;

        setValue('description', e.target.value, {
            shouldValidate: true,
        });

        el.style.height = 'auto';

        if (el.scrollHeight > MAX_HEIGHT) {
            el.style.height = `${MAX_HEIGHT}px`;
            el.style.overflowY = 'auto';
        } else {
            el.style.height = `${el.scrollHeight}px`;
            el.style.overflowY = 'hidden';
        }
    };

    const {
        register,
        handleSubmit,
        reset,
        watch,
        formState: { errors },
        setValue,
        trigger,
    } = useForm<BookFormInputs>({
        resolver: yupResolver(schema),
        mode: 'onChange',
        reValidateMode: 'onChange',
    });

    const {
        ref: descriptionRef,
        onChange: descriptionOnChange,
        ...descriptionRest
    } = register('description');

    useEffect(() => {
        const el = textareaRef.current;

        if (el) {
            el.style.height = 'auto';
            el.style.height = el.scrollHeight + 'px';
        }
    }, [watch('description')]);

    const onSubmit: SubmitHandler<BookFormInputs> = async (data) => {
        if (!bookImageFile || !bookVideoFile || !bookPdfFile) {
            showToast(
                'Please upload the image, video, and PDF.',
                'error',
                true,
                undefined,
            );
            return;
        }

        setLoading(true);

        try {
            const [bookImage, bookVideo, bookPdf] = await Promise.all([
                uploadToCloudinary(bookImageFile, 'image'),
                uploadToCloudinary(bookVideoFile, 'video'),
                uploadToCloudinary(bookPdfFile, 'raw'),
            ]);

            const result = await fetchData<
                Record<string, unknown>,
                AddBookResponse
            >({
                baseUrl: process.env.NEXT_PUBLIC_BASE_URL!,
                apiRoute: Axios_Route.addBook,
                method: AxiosMethodEnum.post,
                queryParams: {
                    title: data.title,
                    author: data.author,
                    genre: data.genre,
                    bookVideo,
                    bookPrimaryColor: data.bookPrimaryColor,
                    bookImage,
                    totalNumberOfBooks: Number(data.totalNumberOfBooks),
                    description: data.description,
                    bookPdf,
                },
                isFormData: false,
            });

            if (!result) {
                throw new Error('Failed to add book');
            }

            showToast(
                'Book added successfully',
                'success',
                true,
                undefined,
            );

            router.push(SiteUrls.adminAllBooks);

            reset();
            setColor('');
            setBookImageFile(null);
            setBookVideoFile(null);
            setBookPdfFile(null);

        } catch (error) {
            console.error('Add book error:', error);

            showToast(
                error instanceof Error
                    ? error.message
                    : 'Something went wrong',
                'error',
                true,
                undefined
            );

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const el = textareaRef.current;
        if (!el) return;

        el.style.height = 'auto';

        if (el.scrollHeight > MAX_HEIGHT) {
            el.style.height = `${MAX_HEIGHT}px`;
            el.style.overflowY = 'auto';
        } else {
            el.style.height = `${el.scrollHeight}px`;
            el.style.overflowY = 'hidden';
        }
    }, []);

    useEffect(() => {
        if (Object.keys(errors).length > 0) {
            setShakeTrigger((prev) => prev + 1);
        }
    }, [errors]);

    return (
        <div className="!max-w-[1440px] flex flex-col gap-8 sm:gap-10 p-4 sm:p-6 rounded-xl shadow-lg dark:bg-dark-500">

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col gap-4 sm:gap-6"
            >

                {/* Title */}
                <div className="w-full">
                    <label className="block text-xs sm:text-sm md:text-base font-medium mb-2 text-[#403A32] dark:text-[#F8F2E6]">
                        Book Title
                    </label>

                    <motion.input
                        {...register('title')}
                        type="text"
                        placeholder="Enter the book title"
                        className={getInputClass(!!errors.title)}
                        animate={
                            errors.title
                                ? { x: [0, -5, 5, -5, 5, 0] }
                                : { x: 0 }
                        }
                        key={shakeTrigger}
                        transition={{ duration: 0.4 }}
                    />

                    {errors.title && (
                        <p className="text-red-500 text-xs sm:text-sm mt-1.5">
                            {errors.title.message}
                        </p>
                    )}
                </div>

                <div className="w-full flex flex-col gap-4 md:flex-row md:gap-4">

                    {/* Author */}
                    <div className="w-full">
                        <label className="block text-xs sm:text-sm md:text-base font-medium mb-2 text-[#403A32] dark:text-[#F8F2E6]">
                            Author
                        </label>

                        <motion.input
                            {...register('author')}
                            type="text"
                            className={getInputClass(!!errors.author)}
                            placeholder="Enter the author name"
                            animate={
                                errors.author
                                    ? { x: [0, -5, 5, -5, 5, 0] }
                                    : { x: 0 }
                            }
                            key={shakeTrigger}
                            transition={{ duration: 0.4 }}
                        />

                        {errors.author && (
                            <p className="text-red-500 text-xs sm:text-sm mt-1.5">
                                {errors.author.message}
                            </p>
                        )}
                    </div>

                    {/* Total Books */}
                    <div className="w-full">
                        <label className="block text-xs sm:text-sm md:text-base font-medium mb-2 text-[#403A32] dark:text-[#F8F2E6]">
                            Total number of books
                        </label>

                        <motion.input
                            {...register('totalNumberOfBooks')}
                            type="number"
                            className={getInputClass(!!errors.totalNumberOfBooks)}
                            placeholder="Enter the total number of books"
                            animate={
                                errors.totalNumberOfBooks
                                    ? { x: [0, -5, 5, -5, 5, 0] }
                                    : { x: 0 }
                            }
                            key={shakeTrigger}
                            transition={{ duration: 0.4 }}
                        />

                        {errors.totalNumberOfBooks && (
                            <p className="text-red-500 text-xs sm:text-sm mt-1.5">
                                {errors.totalNumberOfBooks.message}
                            </p>
                        )}
                    </div>
                </div>

                <div className="w-full flex flex-col gap-4 md:flex-row md:gap-4">

                    {/* Genre */}
                    <div className="w-full">
                        <label className="block text-xs sm:text-sm md:text-base font-medium mb-2 text-[#403A32] dark:text-[#F8F2E6]">
                            Genre
                        </label>

                        <motion.div
                            animate={
                                errors.genre
                                    ? { x: [0, -5, 5, -5, 5, 0] }
                                    : { x: 0 }
                            }
                            key={shakeTrigger}
                            transition={{ duration: 0.4 }}
                        >
                            <CustomInputSelect
                                name="genre"
                                placeholder="Select a genre"
                                Values={[
                                    'Fiction',
                                    'Non-fiction',
                                    'Science',
                                    'Biography',
                                ]}
                                value={watch('genre')}
                                onChange={(val: string | number) => {
                                    setValue('genre', String(val));
                                    trigger('genre');
                                }}
                                errors={
                                    errors.genre?.message
                                        ? [errors.genre.message]
                                        : []
                                }
                                containerClassName="w-full"
                            />
                        </motion.div>

                        {errors.genre && (
                            <p className="text-red-500 text-xs sm:text-sm mt-1.5">
                                {errors.genre.message}
                            </p>
                        )}
                    </div>

                    {/* Book Primary Color */}
                    <div className="relative w-full">
                        <label className="block text-xs sm:text-sm md:text-base font-medium mb-2 text-[#403A32] dark:text-[#F8F2E6]">
                            Book Primary Color
                        </label>

                        <motion.input
                            id="bookPrimaryColorInput"
                            type="text"
                            {...register('bookPrimaryColor')}
                            value={color}
                            readOnly
                            onFocus={() => setShowPicker(true)}
                            className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer z-10"
                        />

                        <motion.div
                            onClick={() =>
                                document.getElementById('bookPrimaryColorInput')?.focus()
                            }
                            className={`
                                w-full rounded-xl border px-4 py-3
                                text-sm sm:text-base font-medium
                                outline-none transition-all duration-300
                                bg-light-600 dark:bg-dark-400
                                border-[#E5DED2] dark:border-white/10
                                hover:border-[#1565C0]/50 dark:hover:border-[#1565C0]/60
                                cursor-pointer
                                ${errors.bookPrimaryColor
                                    ? '!border-red-500'
                                    : ''
                                }
                                ${!color
                                    ? 'text-gray-400 dark:text-gray-500'
                                    : 'text-[#17130F] dark:text-[#F8F2E6]'
                                }
                            `}
                            animate={
                                errors.bookPrimaryColor
                                    ? { x: [0, -5, 5, -5, 5, 0] }
                                    : { x: 0 }
                            }
                            key={shakeTrigger}
                            transition={{ duration: 0.4 }}
                        >
                            <div className="flex items-center gap-2">
                                <div
                                    style={{
                                        backgroundColor: color || 'transparent',
                                    }}
                                    className="w-5 h-5 sm:w-6 sm:h-6 rounded border border-gray-300 shrink-0"
                                />

                                <p className="text-sm sm:text-base">
                                    {color || 'Select a color'}
                                </p>
                            </div>
                        </motion.div>

                        {/* ChromePicker */}
                        {showPicker && (
                            <div className="absolute z-50 mt-2">
                                <ChromePicker
                                    color={color}
                                    disableAlpha
                                    onChange={(c) => setColor(c.hex)}
                                    onChangeComplete={(c) => {
                                        setColor(c.hex);
                                        setValue('bookPrimaryColor', c.hex, {
                                            shouldValidate: true,
                                        });
                                        setShowPicker(false);
                                    }}
                                />
                            </div>
                        )}

                        {errors.bookPrimaryColor && (
                            <p className="text-red-500 text-xs sm:text-sm mt-1.5">
                                {errors.bookPrimaryColor.message}
                            </p>
                        )}
                    </div>
                </div>

                {/* Book Image */}
                <div>
                    <label className="block text-xs sm:text-sm md:text-base font-medium mb-3 text-[#403A32] dark:text-[#F8F2E6]">
                        Book Image
                    </label>

                    <DragAndDropUpload
                        type="image"
                        onChange={(file) => {
                            if (file instanceof File) {
                                setBookImageFile(file);

                                setValue('bookImage', file.name, {
                                    shouldValidate: true,
                                    shouldDirty: true,
                                });
                            }
                        }}
                        error={errors.bookImage?.message}
                        shakeTrigger={shakeTrigger}
                    />
                </div>

                {/* Book Video */}
                <div>
                    <label className="block text-xs sm:text-sm md:text-base font-medium mb-3 text-[#403A32] dark:text-[#F8F2E6]">
                        Book Video
                    </label>

                    <DragAndDropUpload
                        type="video"
                        onChange={(file) => {
                            if (file instanceof File) {
                                setBookVideoFile(file);

                                setValue('bookVideo', file.name, {
                                    shouldValidate: true,
                                    shouldDirty: true,
                                });
                            }
                        }}
                        error={errors.bookVideo?.message}
                        shakeTrigger={shakeTrigger}
                    />
                </div>

                {/* Book PDF */}
                <div>
                    <label className="block text-xs sm:text-sm md:text-base font-medium mb-3 text-[#403A32] dark:text-[#F8F2E6]">
                        Book PDF
                    </label>

                    <DragAndDropUpload
                        type="pdf"
                        onChange={(file) => {
                            if (file instanceof File) {
                                setBookPdfFile(file);

                                setValue('bookPdf', file.name, {
                                    shouldValidate: true,
                                    shouldDirty: true,
                                });
                            }
                        }}
                        error={errors.bookPdf?.message}
                        shakeTrigger={shakeTrigger}
                    />
                </div>

                {/* Book Summary */}
                <div>
                    <label className="block text-xs sm:text-sm md:text-base font-medium mb-2 text-[#403A32] dark:text-[#F8F2E6]">
                        Book Summary
                    </label>

                    <motion.textarea
                        {...descriptionRest}
                        ref={(el) => {
                            descriptionRef(el);
                            textareaRef.current = el;
                        }}
                        rows={3}
                        className={`
                            ${getInputClass(!!errors.description)}
                            px-4 py-3
                            resize-none
                            scroll-gray1
                        `}
                        placeholder="Write a brief summary of the book"
                        onChange={handleDescriptionChange}
                        style={{
                            lineHeight: `${LINE_HEIGHT}px`,
                            maxHeight: `${MAX_HEIGHT}px`,
                        }}
                    />

                    {errors.description && (
                        <p className="text-red-500 text-xs sm:text-sm mt-1.5">
                            {errors.description.message}
                        </p>
                    )}
                </div>

                <CustomButton
                    text={loading ? 'Updating...' : 'Update Book'}
                    containerClassName="w-full sm:w-fit py-2 sm:py-3 cursor-pointer"
                    color="blue"
                    type="submit"
                    loading={loading}
                />

            </form>
        </div>
    );
};

export default AddBookPage;