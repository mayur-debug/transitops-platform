const {

    body,

    validationResult

} = require("express-validator");

const maintenanceValidation = [

    body("vehicle")

        .notEmpty()

        .withMessage("Vehicle is required"),

    body("serviceType")

        .notEmpty()

        .withMessage("Service type is required"),

    body("garage")

        .notEmpty()

        .withMessage("Garage name is required"),

    body("serviceDate")

        .notEmpty()

        .withMessage("Service date is required"),

    body("cost")

        .isNumeric()

        .withMessage("Cost must be numeric")

];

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

    maintenanceValidation,

    validate

};