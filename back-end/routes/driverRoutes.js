const express = require("express");

const router = express.Router();

const {

    createDriver,

    getDrivers,

    getDriverById,

    updateDriver,

    deleteDriver

} = require("../controllers/driverController");

const {

    protect

} = require("../middleware/authMiddleware");

const {

    driverValidation,

    validate

} = require("../validators/driverValidation");

// ==========================================
// Driver Routes
// ==========================================

// GET All Drivers
// POST Create Driver

router.route("/")

.get(

    protect,

    getDrivers

)

.post(

    protect,

    driverValidation,

    validate,

    createDriver

);

// GET Driver By ID
// UPDATE Driver
// DELETE Driver

router.route("/:id")

.get(

    protect,

    getDriverById

)

.put(

    protect,

    driverValidation,

    validate,

    updateDriver

)

.delete(

    protect,

    deleteDriver

);

module.exports = router;