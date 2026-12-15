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
    const [color, setColor] = useState('');
    const [showPicker, setShowPicker] = useState(false);
    const [shakeTrigger, setShakeTrigger] = useState(0);
    const textareaRef = useRef<HTMLTextAreaElement | null>(null);
    const MAX_LINES = 20;
    const LINE_HEIGHT = 24;
    const MAX_HEIGHT = MAX_LINES * LINE_HEIGHT;

    const handleDescriptionChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const el = textareaRef.current;
        if (!el) return;

        setValue("description", e.target.value, { shouldValidate: true });
        el.style.height = "auto";
        if (el.scrollHeight > MAX_HEIGHT) {
            el.style.height = `${MAX_HEIGHT}px`;
            el.style.overflowY = "auto";
        } else {
            el.style.height = `${el.scrollHeight}px`;
            el.style.overflowY = "hidden";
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
        mode: "onChange",
        reValidateMode: "onChange",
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
                    bookPrimaryColor: color || formData.bookPrimaryColor,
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
                undefined,
            );

            router.push(SiteUrls.adminAllBooks);

            reset();
            setColor('');
            setBookImageFile(null);
            setBookVideoFile(null);
            setBookPdfFile(null);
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


    useEffect(() => {
        const el = textareaRef.current;
        if (!el) return;

        el.style.height = "auto";

        if (el.scrollHeight > MAX_HEIGHT) {
            el.style.height = `${MAX_HEIGHT}px`;
            el.style.overflowY = "auto";
        } else {
            el.style.height = `${el.scrollHeight}px`;
            el.style.overflowY = "hidden";
        }
    }, []);

    useEffect(() => {
        if (Object.keys(errors).length > 0) {
            setShakeTrigger((prev) => prev + 1);
        }
    }, [errors]);

    useEffect(() => {
        if (!data) return;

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
    }, [data, reset]);

    return (
        <div className="!max-w-[1440px] flex flex-col gap-8 sm:gap-10 p-4 sm:p-6 rounded-xl shadow-lg dark:bg-dark-500">

            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 sm:gap-6">
                {/* Title */}
                <div className='w-full'>
                    <label className="block text-xs sm:text-sm md:text-base font-medium mb-1 text-gray-900 dark:text-white">
                        Book Title
                    </label>
                    <motion.input
                        {...register('title')}
                        type="text"
                        placeholder="Enter the book title"
                        className="w-full border rounded-lg p-3 sm:p-4 focus:outline-none focus:ring-2 bg-light-600 dark:bg-dark-400 text-gray-900 dark:!text-white text-sm sm:text-base"
                        animate={errors.title ? { x: [0, -5, 5, -5, 5, 0] } : { x: 0 }}
                        key={shakeTrigger}
                        transition={{ duration: 0.4 }}
                    />
                    {errors.title && (
                        <p className="text-red-500 text-xs sm:text-sm mt-1">{errors.title.message}</p>
                    )}
                </div>

                <div className='w-full flex flex-col gap-4 md:flex-row md:gap-4'>
                    {/* Author */}
                    <div className='w-full'>
                        <label className="block text-xs sm:text-sm md:text-base font-medium mb-1 text-gray-900 dark:text-white">
                            Author
                        </label>
                        <motion.input
                            {...register('author')}
                            type="text"
                            className="w-full border rounded-lg p-3 sm:p-4 focus:outline-none focus:ring-2 bg-light-600 dark:bg-dark-400 text-gray-900 dark:!text-white text-sm sm:text-base"
                            placeholder="Enter the author name"
                            animate={errors.author ? { x: [0, -5, 5, -5, 5, 0] } : { x: 0 }}
                            key={shakeTrigger}
                            transition={{ duration: 0.4 }}
                        />
                        {errors.author && (
                            <p className="text-red-500 text-xs sm:text-sm mt-1">{errors.author.message}</p>
                        )}
                    </div>

                    {/* Total Books */}
                    <div className='w-full'>
                        <label className="block text-xs sm:text-sm md:text-base font-medium mb-1 text-gray-900 dark:text-white">
                            Total number of books
                        </label>
                        <motion.input
                            {...register('totalNumberOfBooks')}
                            type="number"
                            className="w-full border rounded-lg p-3 sm:p-4 focus:outline-none focus:ring-2 bg-light-600 dark:bg-dark-400 text-gray-900 dark:!text-white text-sm sm:text-base"
                            placeholder="Enter the total number of books"
                            animate={errors.totalNumberOfBooks ? { x: [0, -5, 5, -5, 5, 0] } : { x: 0 }}
                            key={shakeTrigger}
                            transition={{ duration: 0.4 }}
                        />
                        {errors.totalNumberOfBooks && (
                            <p className="text-red-500 text-xs sm:text-sm mt-1">{errors.totalNumberOfBooks.message}</p>
                        )}
                    </div>
                </div>

                <div className='w-full flex flex-col gap-4 md:flex-row md:gap-4'>
                    {/* Genre */}
                    <div className='w-full'>
                        <label className="block text-xs sm:text-sm md:text-base font-medium mb-1 text-gray-900 dark:text-white">
                            Genre
                        </label>
                        <motion.div
                            animate={errors.genre ? { x: [0, -5, 5, -5, 5, 0] } : { x: 0 }}
                            key={shakeTrigger}
                            transition={{ duration: 0.4 }}
                        >
                            <CustomInputSelect
                                name="genre"
                                placeholder="Select a genre"
                                Values={["Fiction", "Non-fiction", "Science", "Biography"]}
                                value={watch("genre")}
                                onChange={(val: string | number) => {
                                    setValue("genre", String(val));
                                    trigger("genre");
                                }}
                                errors={errors.genre?.message ? [errors.genre.message] : []}
                                containerClassName="w-full"
                            />
                        </motion.div>
                        {errors.genre && (
                            <p className="text-red-500 text-xs sm:text-sm mt-1">{errors.genre.message}</p>
                        )}
                    </div>

                    {/* Book Primary Color */}
                    <div className="relative w-full">
                        <label className="block text-xs sm:text-sm md:text-base font-medium mb-1 text-gray-900 dark:text-white">
                            Book Primary Color
                        </label>

                        <motion.input
                            type="text"
                            {...register('bookPrimaryColor')}
                            value={color}
                            readOnly
                            onFocus={() => setShowPicker(true)}
                            className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer z-10"
                        />

                        <motion.div
                            onClick={() => document.getElementById('bookPrimaryColorInput')?.focus()}
                            className={`w-full border rounded-lg p-3 pl-4 bg-light-600 dark:bg-dark-400 text-sm sm:text-base cursor-pointer
                            ${!color ? 'text-gray-400' : 'text-gray-700 dark:text-white'}
                            `}
                            animate={errors.bookPrimaryColor ? { x: [0, -5, 5, -5, 5, 0] } : { x: 0 }}
                            key={shakeTrigger}
                            transition={{ duration: 0.4 }}
                        >
                            <div className='flex items-center gap-2'>
                                <div
                                    style={{ backgroundColor: color || 'transparent' }}
                                    className="w-5 h-5 sm:w-6 sm:h-6 rounded border border-gray-300"
                                />
                                <p className={`${!color ? 'text-gray-400' : 'text-gray-700 dark:text-white'} text-sm sm:text-base`}>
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
                            <p className="text-red-500 text-xs sm:text-sm mt-1">{errors.bookPrimaryColor.message}</p>
                        )}
                    </div>
                </div>

                {/* Book Image */}
                <div>
                    <label className="block text-xs sm:text-sm md:text-base font-medium !mb-3 text-gray-900 dark:text-white">
                        Book Image
                        <DragAndDropUpload
                            type="image"
                            preview={data.bookImage}

                            onChange={(file) => {
                                setBookImageFile(file);
                                setValue('bookImage', file ? URL.createObjectURL(file) : data.bookImage);
                            }}
                            error={errors.bookImage?.message}
                            shakeTrigger={shakeTrigger}
                        />
                    </label>
                </div>

                {/* Book Video */}
                <div>
                    <label className="block text-xs sm:text-sm md:text-base font-medium mb-1 text-gray-900 dark:text-white">
                        Book Video
                    </label>
                    <DragAndDropUpload
                        type="video"
                        preview={data.bookVideo}
                        onChange={(file) => {
                            setBookVideoFile(file);
                            setValue('bookVideo', file ? URL.createObjectURL(file) : data.bookVideo);
                        }}
                        error={errors.bookVideo?.message}
                        shakeTrigger={shakeTrigger}
                    />
                </div>

                {/* Book pdf */}
                <div>
                    <label className="block text-xs sm:text-sm md:text-base font-medium mb-1 text-gray-900 dark:text-white">
                        Book Pdf
                    </label>
                    <DragAndDropUpload
                        type="pdf"
                        preview={data.bookPdf}
                        onChange={(file) => {
                            setBookPdfFile(file);
                            setValue('bookPdf', file ? URL.createObjectURL(file) : data.bookPdf);
                        }}
                        error={errors.bookPdf?.message}
                        shakeTrigger={shakeTrigger}
                    />
                </div>

                {/* Book Summary */}
                <div>
                    <label className="block text-xs sm:text-sm md:text-base font-medium mb-1 text-gray-900 dark:text-white">
                        Book Summary
                    </label>
                    <motion.textarea
                        {...descriptionRest}
                        ref={(el) => {
                            descriptionRef(el);
                            textareaRef.current = el;
                        }}
                        rows={3}
                        className="w-full border rounded-lg px-3 py-4 sm:px-4 focus:outline-none focus:ring-2 bg-light-600 dark:bg-dark-400 text-gray-900 dark:!text-white text-sm sm:text-base resize-none scroll-gray1"
                        placeholder="Write a brief summary of the book"
                        onChange={handleDescriptionChange}
                        style={{ lineHeight: `${LINE_HEIGHT}px`, maxHeight: `${MAX_HEIGHT}px` }}
                    />

                    {errors.description && (
                        <p className="text-red-500 text-xs sm:text-sm mt-1">{errors.description.message}</p>
                    )}
                </div>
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