import AddBookPage from "../_components/AddBookPage";

const AddBook = async () => {

    return (
        <div className="bg-light-300 dark:bg-dark-500 px-8 py-10 mt-16 md:!mt-[70px] w-full min-h-dvh">
            <div className="flex flex-col gap-6 bg-light-300 dark:bg-dark-500 py-6 px-5 rounded-lg min-h-dvh">
                <AddBookPage />
            </div>
        </div>
    );
};

export default AddBook;
