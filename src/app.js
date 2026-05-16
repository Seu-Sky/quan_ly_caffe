require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const path = require('path');
const cookieParser = require('cookie-parser');
const expressLayouts = require('express-ejs-layouts'); 
const session = require('express-session'); 

const route = require('./routes');
const connectDB = require('./models/database');
const { checkUser } = require('./middlewares/userMiddleware');
const { notFound, errorHandler } = require('./middlewares/errorMiddleware');

const app = express();

connectDB();


app.use(expressLayouts); 
app.set('layout', 'layouts/main'); 
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// middlewares xử lý dữ liệu cơ bản 
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// parse cookies
app.use(cookieParser(process.env.COOKIE_SECRET));
app.use(express.static(path.join(__dirname, 'public')));

// cấu hình Session
app.use(session({
    secret: process.env.SESSION_SECRET || 'my_super_secret_session_key',
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 2 * 60 * 60 * 1000 }
}));

app.use(checkUser);

route(app);

app.use(notFound);

app.use(errorHandler);

module.exports = app;