const express = require("express");

const router = express.Router();

const {

    createMaintenance,

    getMaintenances,

    getMaintenanceById,

    updateMaintenance,

    deleteMaintenance

} = require("../controllers/maintenanceController");

const {

    protect

} = require("../middleware/authMiddleware");

const {

    maintenanceValidation,

    validate

} = require("../validators/maintenanceValidation");

// ==========================================
// Maintenance Routes
// ==========================================

// GET All Maintenance Records
// POST Create Maintenance Record

router.route("/")

.get(

    protect,

    getMaintenances

)

.post(

    protect,

    maintenanceValidation,

    validate,

    createMaintenance

);

// GET By ID
// UPDATE
// DELETE

router.route("/:id")

.get(

    protect,

    getMaintenanceById

)

.put(

    protect,

    maintenanceValidation,

    validate,

    updateMaintenance

)

.delete(

    protect,

    deleteMaintenance

);

module.exports = router;