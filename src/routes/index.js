const authRoutes = require('./authRoutes');
const menuRoutes = require('./menuRoutes');
const siteRouter = require('./siteRouter');

function route(app) {
    app.use('/auth', authRoutes);
    app.use('/menu', menuRoutes);
    app.use('/', siteRouter);
}

module.exports = route;
