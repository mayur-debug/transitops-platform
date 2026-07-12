const express = require("express");

const router = express.Router();

const {

    getProfile,

    updateProfile,

    changePassword

} = require("../controllers/userController");

const {

    protect

} = require("../middleware/authMiddleware");

// ==========================================
// User Profile Routes
// ==========================================

router.get(

    "/profile",

    protect,

    getProfile

);

router.put(

    "/profile",

    protect,

    updateProfile

);

router.put(

    "/change-password",

    protect,

    changePassword

);

module.exports = router;