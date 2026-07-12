const {

    writeAccessLog

} = require("../utils/logger");

// ==========================================
// Logger Middleware
// ==========================================

const logger = (req, res, next) => {

    const start = Date.now();

    res.on("finish", () => {

        const duration = Date.now() - start;

        const log =

            `[${new Date().toLocaleString()}] ` +

            `${req.method} ` +

            `${req.originalUrl} ` +

            `${res.statusCode} ` +

            `${duration}ms`;

        console.log(log);

        writeAccessLog(log);

    });

    next();

};

module.exports = logger;