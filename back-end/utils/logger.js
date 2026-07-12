const fs = require("fs");
const path = require("path");

// ==========================================
// Log Directory
// ==========================================

const logDirectory = path.join(__dirname, "..", "logs");

if (!fs.existsSync(logDirectory)) {

    fs.mkdirSync(logDirectory);

}

const accessLog = path.join(logDirectory, "access.log");

const errorLog = path.join(logDirectory, "error.log");

// ==========================================
// Access Logger
// ==========================================

const writeAccessLog = (message) => {

    fs.appendFileSync(

        accessLog,

        message + "\n"

    );

};

// ==========================================
// Error Logger
// ==========================================

const writeErrorLog = (message) => {

    fs.appendFileSync(

        errorLog,

        message + "\n"

    );

};

module.exports = {

    writeAccessLog,

    writeErrorLog

};