const { body, validationResult } = require("express-validator");

const driverValidation = [

    body("name")
        .notEmpty()
        .withMessage("Driver name is required"),

    body("email")
        .isEmail()
        .withMessage("Invalid email"),

    body("phone")
        .isLength({ min: 10, max: 10 })
        .withMessage("Phone number must be 10 digits"),

    body("licenseNumber")
        .notEmpty()
        .withMessage("License number is required"),

    body("experience")
        .optional()
        .isNumeric(),

    body("salary")
        .optional()
        .isNumeric()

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

    driverValidation,

    validate

};