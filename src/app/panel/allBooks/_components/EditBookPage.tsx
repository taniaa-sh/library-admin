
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
import { useRouter } from 'next/navigation';
import { uploadToCloudinary } from '@/utils/cloudinary';
import { fetchData } from '@/utils/utils';
import { Axios_Route } from '@/utils/axiosRoutes';
import SiteUrls from '@/utils/routs';

const schema = yup.object({
    title: yup.string().trim().required('Title is required'),
    author: yup.string().trim().required('Author is required'),
    genre: yup.string().required('Genre is required'),
    bookVideo: yup.string().required('Book video is required'),
    bookPrimaryColor: yup.string().required('Book primary color is required'),
    bookImage: yup.string().required('Book image is required'),
    totalNumberOfBooks: yup.string().required('Total number of books is required'),
    description: yup.string().required('Description is required'),
    bookPdf: yup.string().required('Book pdf is required'),
}).required();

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

const EditBookPage = ({ data }: Props) => {
    const router = useRouter();

    const [bookImageFile, setBookImageFile] = useState<File | null>(null);
    const [bookVideoFile, setBookVideoFile] = useState<File | null>(null);
    const [bookPdfFile, setBookPdfFile] = useState<File | null>(null);

    const [loading, setLoading] = useState(false);
    const [color, setColor] = useState(data.bookPrimaryColor ?? '');
    const [showPicker, setShowPicker] = useState(false);
    const [shakeTrigger, setShakeTrigger] = useState(0);

    const textareaRef = useRef<HTMLTextAreaElement | null>(null);

    const MAX_LINES = 20;
    const LINE_HEIGHT = 24;
    const MAX_HEIGHT = MAX_LINES * LINE_HEIGHT;

    const {
        register,
        handleSubmit,
        reset,
        watch,
        formState: { errors },
        setValue,
    } = useForm<BookFormInputs>({
        resolver: yupResolver(schema),
        mode: 'onChange',
        reValidateMode: 'onChange',
        defaultValues: {
            title: data.title ?? '',
            author: data.author ?? '',
            genre: data.genre ?? '',
            bookVideo: data.bookVideo ?? '',
            bookPrimaryColor: data.bookPrimaryColor ?? '',
            bookImage: data.bookImage ?? '',
            totalNumberOfBooks: String(data.totalNumberOfBooks ?? ''),
            description: data.description ?? '',
            bookPdf: data.bookPdf ?? '',
        },
    });

    const descriptionValue = watch('description');

    // Keep textarea height synchronized with its content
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
    }, [descriptionValue]);

    // Update form values if another book is loaded
    useEffect(() => {
        reset({
            title: data.title ?? '',
            author: data.author ?? '',
            genre: data.genre ?? '',
            bookVideo: data.bookVideo ?? '',
            bookPrimaryColor: data.bookPrimaryColor ?? '',
            bookImage: data.bookImage ?? '',
            totalNumberOfBooks: String(data.totalNumberOfBooks ?? ''),
            description: data.description ?? '',
            bookPdf: data.bookPdf ?? '',
        });

        setColor(data.bookPrimaryColor ?? '');

        setBookImageFile(null);
        setBookVideoFile(null);
        setBookPdfFile(null);
    }, [data._id, reset]);

    // Animate validation errors without remounting inputs
    useEffect(() => {
        if (Object.keys(errors).length > 0) {
            setShakeTrigger(prev => prev + 1);
        }
    }, [errors]);

    // Description change handler
    const handleDescriptionChange = (
        e: React.ChangeEvent<HTMLTextAreaElement>
    ) => {
        setValue('description', e.target.value, {
            shouldValidate: true,
            shouldDirty: true,
        });
    };

    // Submit form
    const onSubmit: SubmitHandler<BookFormInputs> = async (formData) => {
        setLoading(true);

        try {
            const [bookImage, bookVideo, bookPdf] = await Promise.all([
                bookImageFile
                    ? uploadToCloudinary(bookImageFile, 'image')
                    : Promise.resolve(data.bookImage),

                bookVideoFile
                    ? uploadToCloudinary(bookVideoFile, 'video')
                    : Promise.resolve(data.bookVideo),

                bookPdfFile
                    ? uploadToCloudinary(bookPdfFile, 'raw')
                    : Promise.resolve(data.bookPdf),
            ]);

            const result = await fetchData<
                Record<string, unknown>,
                unknown
            >({
                baseUrl: process.env.NEXT_PUBLIC_BASE_URL!,
                apiRoute: Axios_Route.updateBook + `/${data.id}`,
                method: AxiosMethodEnum.put,
                queryParams: {
                    title: formData.title.trim(),
                    author: formData.author.trim(),
                    genre: formData.genre,
                    bookVideo,
                    bookPrimaryColor: formData.bookPrimaryColor,
                    bookImage,
                    totalNumberOfBooks: Number(formData.totalNumberOfBooks),
                    description: formData.description.trim(),
                    bookPdf,
                },
                isFormData: false,
            });

            if (!result) {
                throw new Error('Failed to update book');
            }

            showToast(
                'Book updated successfully',
                'success',
                true,
                undefined
            );

            router.push(SiteUrls.adminAllBooks);

        } catch (error) {
            console.error('Update book error:', error);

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

    const animateError = (hasError: boolean) => ({
        x: hasError ? [0, -5, 5, -5, 5, 0] : 0,
    });

    return (
        <div className="!max-w-[1440px] flex flex-col gap-8 sm:gap-10 p-4 sm:p-6 rounded-xl shadow-lg dark:bg-dark-500">

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col gap-4 sm:gap-6"
            >

                {/* Title */}
                <motion.div
                    className="w-full"
                    animate={animateError(!!errors.title)}
                    transition={{ duration: 0.4 }}
                >
                    <label className="block text-xs sm:text-sm md:text-base font-medium mb-1 text-gray-900 dark:text-white">
                        Book Title
                    </label>

                    <input
                        {...register('title')}
                        type="text"
                        placeholder="Enter the book title"
                        className="w-full border rounded-lg p-3 sm:p-4 focus:outline-none focus:ring-2 bg-light-600 dark:bg-dark-400 text-gray-900 dark:!text-white text-sm sm:text-base"
                    />

                    {errors.title && (
                        <p className="text-red-500 text-xs sm:text-sm mt-1">
                            {errors.title.message}
                        </p>
                    )}
                </motion.div>

                {/* Author and Total Books */}
                <div className="w-full flex flex-col gap-4 md:flex-row md:gap-4">

                    {/* Author */}
                    <motion.div
                        className="w-full"
                        animate={animateError(!!errors.author)}
                        transition={{ duration: 0.4 }}
                    >
                        <label className="block text-xs sm:text-sm md:text-base font-medium mb-1 text-gray-900 dark:text-white">
                            Author
                        </label>

                        <input
                            {...register('author')}
                            type="text"
                            placeholder="Enter the author name"
                            className="w-full border rounded-lg p-3 sm:p-4 focus:outline-none focus:ring-2 bg-light-600 dark:bg-dark-400 text-gray-900 dark:!text-white text-sm sm:text-base"
                        />

                        {errors.author && (
                            <p className="text-red-500 text-xs sm:text-sm mt-1">
                                {errors.author.message}
                            </p>
                        )}
                    </motion.div>

                    {/* Total Books */}
                    <motion.div
                        className="w-full"
                        animate={animateError(!!errors.totalNumberOfBooks)}
                        transition={{ duration: 0.4 }}
                    >
                        <label className="block text-xs sm:text-sm md:text-base font-medium mb-1 text-gray-900 dark:text-white">
                            Total number of books
                        </label>

                        <input
                            {...register('totalNumberOfBooks')}
                            type="number"
                            placeholder="Enter the total number of books"
                            className="w-full border rounded-lg p-3 sm:p-4 focus:outline-none focus:ring-2 bg-light-600 dark:bg-dark-400 text-gray-900 dark:!text-white text-sm sm:text-base"
                        />

                        {errors.totalNumberOfBooks && (
                            <p className="text-red-500 text-xs sm:text-sm mt-1">
                                {errors.totalNumberOfBooks.message}
                            </p>
                        )}
                    </motion.div>

                </div>

                {/* Genre and Primary Color */}
                <div className="w-full flex flex-col gap-4 md:flex-row md:gap-4">

                    {/* Genre */}
                    <motion.div
                        className="w-full"
                        animate={animateError(!!errors.genre)}
                        transition={{ duration: 0.4 }}
                    >
                        <label className="block text-xs sm:text-sm md:text-base font-medium mb-1 text-gray-900 dark:text-white">
                            Genre
                        </label>

                        <CustomInputSelect
                            name="genre"
                            placeholder="Select a genre"
                            Values={['Fiction', 'Non-fiction', 'Science', 'Biography']}
                            value={watch('genre')}
                            onChange={(val: string | number) => {
                                setValue('genre', String(val), {
                                    shouldValidate: true,
                                    shouldDirty: true,
                                });
                            }}
                            errors={errors.genre?.message ? [errors.genre.message] : []}
                            containerClassName="w-full"
                        />

                        {errors.genre && (
                            <p className="text-red-500 text-xs sm:text-sm mt-1">
                                {errors.genre.message}
                            </p>
                        )}
                    </motion.div>

                    {/* Book Primary Color */}
                    <motion.div
                        className="relative w-full"
                        animate={animateError(!!errors.bookPrimaryColor)}
                        transition={{ duration: 0.4 }}
                    >
                        <label className="block text-xs sm:text-sm md:text-base font-medium mb-1 text-gray-900 dark:text-white">
                            Book Primary Color
                        </label>

                        <button
                            type="button"
                            onClick={() => setShowPicker(prev => !prev)}
                            className={`w-full border rounded-lg p-3 pl-4 bg-light-600 dark:bg-dark-400 text-sm sm:text-base cursor-pointer text-left
                                ${!color ? 'text-gray-400' : 'text-gray-700 dark:text-white'}`}
                        >
                            <div className="flex items-center gap-2">
                                <div
                                    style={{ backgroundColor: color || 'transparent' }}
                                    className="w-5 h-5 sm:w-6 sm:h-6 rounded border border-gray-300"
                                />

                                <span>
                                    {color || 'Select a color'}
                                </span>
                            </div>
                        </button>

                        {showPicker && (
                            <div className="absolute z-50 mt-2">
                                <ChromePicker
                                    color={color}
                                    disableAlpha
                                    onChange={(c) => {
                                        setColor(c.hex);

                                        setValue('bookPrimaryColor', c.hex, {
                                            shouldValidate: true,
                                            shouldDirty: true,
                                        });
                                    }}
                                    onChangeComplete={(c) => {
                                        setColor(c.hex);
                                        setValue('bookPrimaryColor', c.hex, {
                                            shouldValidate: true,
                                            shouldDirty: true,
                                        });
                                        setShowPicker(false);
                                    }}
                                />
                            </div>
                        )}

                        {errors.bookPrimaryColor && (
                            <p className="text-red-500 text-xs sm:text-sm mt-1">
                                {errors.bookPrimaryColor.message}
                            </p>
                        )}
                    </motion.div>

                </div>

                {/* Book Image */}
                <motion.div
                    animate={animateError(!!errors.bookImage)}
                    transition={{ duration: 0.4 }}
                >
                    <label className="block text-xs sm:text-sm md:text-base font-medium !mb-3 text-gray-900 dark:text-white">
                        Book Image
                    </label>

                    <DragAndDropUpload
                        type="image"
                        preview={data.bookImage}
                        onChange={(file) => {
                            setBookImageFile(file);

                            setValue(
                                'bookImage',
                                file ? URL.createObjectURL(file) : data.bookImage,
                                {
                                    shouldValidate: true,
                                    shouldDirty: true,
                                }
                            );
                        }}
                        error={errors.bookImage?.message}
                        shakeTrigger={shakeTrigger}
                    />
                </motion.div>

                {/* Book Video */}
                <motion.div
                    animate={animateError(!!errors.bookVideo)}
                    transition={{ duration: 0.4 }}
                >
                    <label className="block text-xs sm:text-sm md:text-base font-medium mb-1 text-gray-900 dark:text-white">
                        Book Video
                    </label>

                    <DragAndDropUpload
                        type="video"
                        preview={data.bookVideo}
                        onChange={(file) => {
                            setBookVideoFile(file);

                            setValue(
                                'bookVideo',
                                file ? URL.createObjectURL(file) : data.bookVideo,
                                {
                                    shouldValidate: true,
                                    shouldDirty: true,
                                }
                            );
                        }}
                        error={errors.bookVideo?.message}
                        shakeTrigger={shakeTrigger}
                    />
                </motion.div>

                {/* Book PDF */}
                <motion.div
                    animate={animateError(!!errors.bookPdf)}
                    transition={{ duration: 0.4 }}
                >
                    <label className="block text-xs sm:text-sm md:text-base font-medium mb-1 text-gray-900 dark:text-white">
                        Book PDF
                    </label>

                    <DragAndDropUpload
                        type="pdf"
                        preview={data.bookPdf}
                        onChange={(file) => {
                            setBookPdfFile(file);

                            setValue(
                                'bookPdf',
                                file ? URL.createObjectURL(file) : data.bookPdf,
                                {
                                    shouldValidate: true,
                                    shouldDirty: true,
                                }
                            );
                        }}
                        error={errors.bookPdf?.message}
                        shakeTrigger={shakeTrigger}
                    />
                </motion.div>

                {/* Book Summary */}
                <motion.div
                    animate={animateError(!!errors.description)}
                    transition={{ duration: 0.4 }}
                >
                    <label className="block text-xs sm:text-sm md:text-base font-medium mb-1 text-gray-900 dark:text-white">
                        Book Summary
                    </label>

                    <textarea
                        {...register('description')}
                        ref={(el) => {
                            register('description').ref(el);
                            textareaRef.current = el;
                        }}
                        rows={3}
                        className="w-full border rounded-lg px-3 py-4 sm:px-4 focus:outline-none focus:ring-2 bg-light-600 dark:bg-dark-400 text-gray-900 dark:!text-white text-sm sm:text-base resize-none scroll-gray1"
                        placeholder="Write a brief summary of the book"
                        onChange={handleDescriptionChange}
                        style={{
                            lineHeight: `${LINE_HEIGHT}px`,
                            maxHeight: `${MAX_HEIGHT}px`,
                        }}
                    />

                    {errors.description && (
                        <p className="text-red-500 text-xs sm:text-sm mt-1">
                            {errors.description.message}
                        </p>
                    )}
                </motion.div>

                {/* Submit */}
                <CustomButton
                    text={loading ? 'Updating...' : 'Edit Book'}
                    containerClassName="w-full sm:w-fit py-2 sm:py-3 cursor-pointer"
                    color="blue"
                    type="submit"
                    loading={loading}
                />
            </form>
        </div>
    );
};

export default EditBookPage;