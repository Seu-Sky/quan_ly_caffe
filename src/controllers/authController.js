const User = require('../models/User');
const jwt = require('jsonwebtoken');

// trang đăng nhập/đăng xuất
exports.renderLogin = (req, res) => {
    res.render('pages/login', { title: 'Đăng nhập' });
};
exports.renderRegister = (req, res) => {
    res.render('pages/register', { title: 'Đăng ký' });
};

// xử lý đăng xuất
exports.logout = (req, res) => {
    res.clearCookie('token');
    res.redirect('/auth/login');
};

// xử lý đăng nhập
exports.login = async (req, res) => {
    const { username, password } = req.body;

    try {
        // tìm user trong DB
        const user = await User.findOne({ username });
        if (!user) return res.status(400).send('Tài khoản không tồn tại');

        if (password !== user.password) {
            return res.status(400).send('Mật khẩu không đúng');
        }

        // tạo jwt token
        const token = jwt.sign(
            { id: user._id, username: user.username },
            process.env.JWT_SECRET,
            { expiresIn: '2h' }
        );

        // lưu token vào cookie
        res.cookie('token', token, { httpOnly: true, maxAge: 2 * 60 * 60 * 1000 });
        res.redirect('/menu');
        
    } catch (err) {
        res.status(500).send('Lỗi đăng nhập');
    }
};

// xử lý đăng ký
exports.register = async (req, res) => {
    const { username, password } = req.body;
    try {
        const userExists = await User.findOne({ username });
        if (userExists) return res.status(400).send('Tên đăng nhập đã tồn tại');

        // lưu mk
        const newUser = new User({
            username,
            password: password 
        });
        await newUser.save();

        res.redirect('/auth/login');
    } catch (err) {
        res.status(500).send('Lỗi khi đăng ký tài khoản');
    }
};
