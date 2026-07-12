const { body, validationResult } = require("express-validator");

// ==========================================
// Validation Rules
// ==========================================

const vehicleValidation = [

    body("number")
        .trim()
        .notEmpty()
        .withMessage("Vehicle number is required"),

    body("type")
        .notEmpty()
        .withMessage("Vehicle type is required"),

    body("capacity")
        .isInt({ min: 1 })
        .withMessage("Capacity must be greater than 0"),

    body("fuelType")
        .optional()
        .isIn([
            "Diesel",
            "Petrol",
            "CNG",
            "Electric"
        ])
        .withMessage("Invalid fuel type"),

    body("status")
        .optional()
        .isIn([
            "Available",
            "On Trip",
            "Maintenance",
            "Inactive"
        ])
        .withMessage("Invalid status")

];

// ==========================================
// Validation Result
// ==========================================

const validate = (req, res, next) => {

    const errors = validationResult(req);

    if (!errors.isEmpty()) {

        return res.status(400).json({

            success: false,

            errors: errors.array()

        });

    }

    next();

};

module.exports = {

    vehicleValidation,

    validate

};