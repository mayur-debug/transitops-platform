const express = require("express");

const router = express.Router();

const {

    createTrip,

    getTrips,

    getTripById,

    updateTrip,

    deleteTrip

} = require("../controllers/tripController");

const {

    protect

} = require("../middleware/authMiddleware");

const {

    tripValidation,

    validate

} = require("../validators/tripValidation");

// ==========================================
// Trip Routes
// ==========================================

// Get All Trips
// Create Trip

router.route("/")

.get(

    protect,

    getTrips

)

.post(

    protect,

    tripValidation,

    validate,

    createTrip

);

// Get Trip By ID
// Update Trip
// Delete Trip

router.route("/:id")

.get(

    protect,

    getTripById

)

.put(

    protect,

    tripValidation,

    validate,

    updateTrip

)

.delete(

    protect,

    deleteTrip

);

module.exports = router;