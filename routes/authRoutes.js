const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const {
    registerUser,
    loginUser,
} = require("../controllers/authController");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get(
    "/profile",
    protect,
    authorize("Manager", "Dispatcher"),
    (req, res) => {
        res.json({
            message: "Protected Route",
            user: req.user,
        });
    }
);

module.exports = router;