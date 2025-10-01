// src/middleware/authorize.js

module.exports = function authorize(allowedRoles = []) {
    return (req, res, next) => {
        const user = req.user; // req.user phải được set sau khi login

        if (!user) {
            // Nếu chưa login
            return res.status(401).render("users/login", { message: "Vui lòng đăng nhập" });
        }

        if (!allowedRoles.includes(user.role)) {
            // Nếu role không được phép
            return res.status(403).render("users/profile", { message: "Bạn không có quyền truy cập" });
        }

        // Nếu hợp lệ
        next();
    };
};
