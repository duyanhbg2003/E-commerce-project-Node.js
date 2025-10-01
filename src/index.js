const express = require('express')
const morgan = require('morgan')
const { engine } = require('express-handlebars')
const path = require('path')
const session = require('express-session')
require("dotenv").config();
const passport = require("./config/passport"); // import file passport.js

const app = express()
const port = 4000

//methodOverride :dùng để fake get/post => put,delete
const methodOverride = require('method-override');
app.use(methodOverride('_method'));

//connnect db project-nodejs-2025
const db = require('./config/db/index')
db.connect()

// Middleware để đọc dữ liệu từ form
app.use(express.urlencoded({ extended: true })); // form-urlencoded
app.use(express.json()); // nếu gửi JSON từ client

// Session setup
app.use(session({
    secret: process.env.SESSION_SECRET, // đọc từ .env
    resave: false,
    saveUninitialized: false
}))

// Khởi tạo passport
app.use(passport.initialize());
app.use(passport.session());

// Gắn user từ session vào res.locals (dùng cho tất cả view)
app.use((req, res, next) => {
    req.user = req.session.user || null;
    res.locals.user = req.session.user || null;
    next();
})

const route = require('./routes/Index')
route(app)

// Log request
app.use(morgan('combined'))

// --- CẤU HÌNH HANDLEBARS ---
app.engine('hbs', engine({
    extname: '.hbs',
    defaultLayout: 'main',
    layoutsDir: path.join(__dirname, 'resources/views/layouts'),
    partialsDir: path.join(__dirname, 'resources/views/partials'),
    helpers: {
        eq: (a, b) => a === b,
        formatPrice: (value) => {
            if (!value) return '0';
            return new Intl.NumberFormat('vi-VN').format(value);
        },
        multiply: (a, b) => a * b
    }

}));
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'resources/views'));


// Cho phép serve file tĩnh từ thư mục "public"
app.use(express.static(path.join(__dirname, 'resources/public')))
console.log('Static path:', path.join(__dirname, 'resources/public'))

// ---------------------------

// Routes

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`)
})
