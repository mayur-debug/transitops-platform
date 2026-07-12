const multer = require("multer");
const path = require("path");
const fs = require("fs");

// ==========================================
// Storage Configuration
// ==========================================

const storage = multer.diskStorage({

    destination: (req, file, cb) => {

        let folder = "uploads/documents";

        if (file.fieldname === "driverImage") {

            folder = "uploads/drivers";

        }

        else if (file.fieldname === "vehicleImage") {

            folder = "uploads/vehicles";

        }

        else if (file.fieldname === "maintenanceFile") {

            folder = "uploads/maintenance";

        }

        if (!fs.existsSync(folder)) {

            fs.mkdirSync(folder, { recursive: true });

        }

        cb(null, folder);

    },

    filename: (req, file, cb) => {

        const uniqueName =

            Date.now() +

            "-" +

            Math.round(Math.random() * 1000000) +

            path.extname(file.originalname);

        cb(null, uniqueName);

    }

});

// ==========================================
// File Filter
// ==========================================

const fileFilter = (req, file, cb) => {

    const allowed = [

        "image/jpeg",

        "image/png",

        "image/jpg",

        "application/pdf"

    ];

    if (allowed.includes(file.mimetype)) {

        cb(null, true);

    }

    else {

        cb(

            new Error(

                "Only JPG, PNG and PDF files are allowed."

            )

        );

    }

};

const upload = multer({

    storage,

    fileFilter,

    limits: {

        fileSize: 5 * 1024 * 1024

    }

});

module.exports = upload;