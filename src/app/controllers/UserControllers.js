const Users = require('../../models/User')
const bcrypt = require('bcrypt')
class UsersController {
    // hiển thị form đăng kí
    showRegisterForm(req, res) {
        res.render('users/register')
    }
    //viết logic đăng kí và lưu tk vào db
    async logicRegister(req, res, next) {
        try {
            const { fullName, email, password, phone } = req.body
            const hashedPassword = await bcrypt.hash(password, 10)
            const user = new Users({ fullName, email, password: hashedPassword, phone })
            await user.save()
            // console.log(user)
            res.redirect('/users/login')
        } catch (err) {
            res.send('Đăng ký lỗi: ' + err.message)
        }
    }
    // hiển thị form đăng nhập
    showLoginForm(req, res) {
        res.render('users/login')
    }
    //viết logic kiểm tra db đăng nhập và đk
    async logicLogin(req, res) {
        try {
            const { email, password } = req.body
            const user = await Users.findOne({ email })
            if (!user) return res.send('Email không tồn tại')

            const isMatch = await bcrypt.compare(password, user.password)
            if (!isMatch) return res.send('Sai mật khẩu')

            // Lưu user vào session
            // Lưu toàn bộ user vào session
            req.session.user = {
                _id: user._id,
                fullName: user.fullName,
                email: user.email,
                role: user.role // <--- bắt buộc có role
            };//đoạn này p để đúng fullName nó ms trả về nè

            res.redirect('/')
        } catch (err) {
            res.send('Lỗi đăng nhập: ' + err.message)
        }
    }

    logout(req, res) {
        req.session.destroy(() => {
            res.redirect('/')
        })
    }

    async profile(req, res) {
        try {
            const user = await Users.findById({ _id: req.params.id }).lean()
            if (!user) {
                return res.status(404).send("User không tồn tại");
            }
            res.render("users/profile", { user });
        } catch (error) {
            console.error(err);
            res.status(500).send("Lỗi server");
        }
    }
    async editProfile(req, res) {
        try {
            const user = await Users.findById({ _id: req.params.id }).lean()
            res.render('users/editProfile', { user })
        } catch (error) {

        }

    }

    googleCallback(req, res) {
        // req.user được passport gắn vào sau khi authenticate
        req.session.user = { id: req.user._id, fullName: req.user.fullName };
        res.redirect("/");

    }
}
module.exports = new UsersController