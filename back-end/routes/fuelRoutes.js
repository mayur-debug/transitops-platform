const express = require("express");

const router = express.Router();

const {

    createFuel,

    getFuelRecords,

    getFuelById,

    updateFuel,

    deleteFuel

} = require("../controllers/fuelController");

const {

    protect

} = require("../middleware/authMiddleware");

const {

    fuelValidation,

    validate

} = require("../validators/fuelValidation");

// ==========================================
// Fuel Routes
// ==========================================

// GET All Fuel Records
// POST Create Fuel Record

router.route("/")

.get(

    protect,

    getFuelRecords

)

.post(

    protect,

    fuelValidation,

    validate,

    createFuel

);

// GET Fuel By ID
// UPDATE Fuel
// DELETE Fuel

router.route("/:id")

.get(

    protect,

    getFuelById

)

.put(

    protect,

    fuelValidation,

    validate,

    updateFuel

)

.delete(

    protect,

    deleteFuel

);

module.exports = router;