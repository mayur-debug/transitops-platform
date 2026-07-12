const express = require("express");

const router = express.Router();

const {

    getReports,

    exportPDF,

    exportExcel

} = require("../controllers/reportController");

const {

    protect

} = require("../middleware/authMiddleware");

// Reports

router.get(

    "/",

    protect,

    getReports

);

// Export PDF

router.get(

    "/export/pdf",

    protect,

    exportPDF

);

// Export Excel

router.get(

    "/export/excel",

    protect,

    exportExcel

);

module.exports = router;