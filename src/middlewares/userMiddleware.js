const jwt = require('jsonwebtoken');

const checkUser = (req, res, next) => {
    const token = req.cookies.token;
    if (token) {
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            res.locals.user = decoded; 
        } catch (err) {
            console.log("Token lỗi hoặc hết hạn");
            res.locals.user = null;
            res.clearCookie('token'); 
        }
    } else {
        res.locals.user = null;
    }
    next();
};

const requireAuth = (req, res, next) => {
    const token = req.cookies.token;
    if (!token) return res.redirect('/auth/login');

    try {
        const verified = jwt.verify(token, process.env.JWT_SECRET);
        req.user = verified;
        next(); 
    } catch (err) {
        res.clearCookie('token');
        res.redirect('/auth/login');
    }
};

module.exports = { checkUser, requireAuth };
