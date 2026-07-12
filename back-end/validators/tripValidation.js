const {

    body,

    validationResult

} = require("express-validator");

const tripValidation = [

    body("vehicle")

    .notEmpty()

    .withMessage("Vehicle is required"),

    body("driver")

    .notEmpty()

    .withMessage("Driver is required"),

    body("source")

    .notEmpty()

    .withMessage("Source is required"),

    body("destination")

    .notEmpty()

    .withMessage("Destination is required"),

    body("distance")

    .isNumeric()

    .withMessage("Distance must be numeric"),

    body("startDate")

    .notEmpty()

    .withMessage("Start date required")

];

const validate=(req,res,next)=>{

const errors=validationResult(req);

if(!errors.isEmpty()){

return res.status(400).json({

success:false,

errors:errors.array()

});

}

next();

};

module.exports={

tripValidation,

validate

};