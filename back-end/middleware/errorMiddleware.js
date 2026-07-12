const { writeErrorLog } = require("../utils/logger");

const notFound = (req, res, next) => {

    const error = new Error(`Route Not Found - ${req.originalUrl}`);

    res.status(404);

    next(error);

};

const errorHandler = (err, req, res, next) => {

    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

    const errorMessage =

        `[${new Date().toLocaleString()}] ` +

        `${req.method} ` +

        `${req.originalUrl} ` +

        `${statusCode} ` +

        `${err.message}`;

    writeErrorLog(errorMessage);

    res.status(statusCode).json({

        success: false,

        message: err.message,

        stack: process.env.NODE_ENV === "production" ? null : err.stack

    });

};

module.exports = {

    notFound,

    errorHandler

};