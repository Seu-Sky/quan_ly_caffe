const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs'); 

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
    req.session.destroy(); 
    res.redirect('/auth/login');
};

// xử lý đăng nhập
exports.login = async (req, res) => {
    const { username, password } = req.body;

    try {
     
        const user = await User.findOne({ username });
        if (!user) return res.status(400).send('Tài khoản không tồn tại');

       
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).send('Mật khẩu không đúng');
        }

        const token = jwt.sign(
            { id: user._id, username: user.username },
            process.env.JWT_SECRET,
            { expiresIn: '2h' }
        );

        res.cookie('token', token, { httpOnly: true, maxAge: 2 * 60 * 60 * 1000 });
        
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

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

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
