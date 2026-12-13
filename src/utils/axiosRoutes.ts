export const Axios_Route = {
    register: 'api/auth/register',
    login: 'api/auth/login',
    allUser: 'api/auth/getAll',
    updateProfile: "api/auth/update-profile",
    adminDeleteUser: "api/auth/delete",

    addBook: 'api/allBook/addBook',
    allBook: 'api/allBook/getAll',
    allBookLatest: 'api/allBook/recently-added',
    bookDetail: 'api/allBook/getBookById',
    deleteBook: 'api/allBook/deleteBook',
    updateBook: 'api/allBook/updateBook',

    addReview: '/api/review/addReview',
    getAllReviews: '/api/review/getAll',

    allReservation: "api/reservation/admin/all",
    adminRejectBorrowRequest: "api/reservation/requests/reject",
    adminApproveBorrowRequest: "api/reservation/requests/approve",

    adminRegister: "api/adminAuth/register",
    adminLogin: "api/adminAuth/login",
    allAdmin: "api/adminAuth/getAll",
    adminRequests: "api/adminAuth/requests",
    adminApproveRequest: "api/adminAuth/requests/approve",
    adminDenyRequest: "api/adminAuth/requests/reject",
    adminDeleteAdmin: "api/adminAuth/delete",
    updatePassword: "api/adminAuth/forgetPassword",
};
