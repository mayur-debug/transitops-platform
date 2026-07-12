const express = require("express");

const router = express.Router();

const upload = require("../middleware/uploadMiddleware");

const {

    uploadFile

} = require("../controllers/uploadController");

const {

    protect

} = require("../middleware/authMiddleware");

// Upload Driver Image

router.post(

    "/driver",

    protect,

    upload.single("driverImage"),

    uploadFile

);

// Upload Vehicle Image

router.post(

    "/vehicle",

    protect,

    upload.single("vehicleImage"),

    uploadFile

);

// Upload Maintenance File

router.post(

    "/maintenance",

    protect,

    upload.single("maintenanceFile"),

    uploadFile

);

module.exports = router;