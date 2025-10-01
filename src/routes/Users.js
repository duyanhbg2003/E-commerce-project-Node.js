const express = require('express')

const router = express.Router()

const passport = require("../config/passport"); // hoặc đúng path bạn để

const usersController = require('../app/controllers/UserControllers')

const authorize = require("../middleware/auth");

// router/register/showRegisterForm
router.get('/register', usersController.showRegisterForm)
// router/register/logicRegister
router.post('/register', usersController.logicRegister)

// router/login/showLoginForm
router.get('/login', usersController.showLoginForm)
// router/login/logicLogin
router.post('/login', usersController.logicLogin)


// đăng nhập Google
router.get("/google", passport.authenticate("google", { scope: ["profile", "email"] }));

router.get(
    "/google/callback",
    passport.authenticate("google", { failureRedirect: "/users/login" }),
    usersController.googleCallback // gọi method trong class
);

// /users/logout -> đăng xuất tk
router.get('/logout', usersController.logout)

// /users/:id -> trả dữ liệu về profile
router.get('/:id', authorize(["user", "admin"]), usersController.profile)

//  /users/:id:editProfile -> trả dữ liệu về form sửa
router.get('/:id/editProfile', authorize(["user", "admin"]), usersController.editProfile)



module.exports = router
