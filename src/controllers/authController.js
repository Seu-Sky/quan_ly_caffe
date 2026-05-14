const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs'); // Sử dụng bcryptjs để mã hóa mật khẩu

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
    req.session.destroy(); // Hủy session nếu có
    res.redirect('/auth/login');
};

// xử lý đăng nhập
exports.login = async (req, res) => {
    const { username, password } = req.body;

    try {
        // tìm user trong DB
        const user = await User.findOne({ username });
        if (!user) return res.status(400).send('Tài khoản không tồn tại');

        // So sánh mật khẩu bằng bcrypt
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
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
        
        // Lưu user vào session
        req.session.user = { id: user._id, username: user.username };

        res.redirect('/menu');
        
    } catch (err) {
        console.error(err);
        res.status(500).send('Lỗi đăng nhập');
    }
};

// xử lý đăng ký
exports.register = async (req, res) => {
    const { username, password } = req.body;
    try {
        const userExists = await User.findOne({ username });
        if (userExists) return res.status(400).send('Tên đăng nhập đã tồn tại');

        // Mã hóa mật khẩu
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // lưu mk đã mã hóa
        const newUser = new User({
            username,
            password: hashedPassword 
        });
        await newUser.save();

        res.redirect('/auth/login');
    } catch (err) {
        console.error(err);
        res.status(500).send('Lỗi khi đăng ký tài khoản');
    }
};
