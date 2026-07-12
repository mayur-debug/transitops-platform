const {

body,

validationResult

}=require("express-validator");

const fuelValidation=[

body("vehicle")

.notEmpty()

.withMessage("Vehicle is required"),

body("date")

.notEmpty()

.withMessage("Fuel date is required"),

body("station")

.notEmpty()

.withMessage("Fuel station is required"),

body("liters")

.isNumeric()

.withMessage("Liters must be numeric"),

body("cost")

.isNumeric()

.withMessage("Cost must be numeric"),

body("odometer")

.isNumeric()

.withMessage("Odometer must be numeric")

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

fuelValidation,

validate

};