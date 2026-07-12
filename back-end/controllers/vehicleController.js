const Vehicle = require("../models/Vehicle");

// ==========================================
// Create Vehicle
// POST /api/vehicles
// ==========================================

const createVehicle = async (req, res) => {

    try {

        const {

            number,
            type,
            brand,
            model,
            capacity,
            fuelType,
            mileage,
            purchaseDate,
            insuranceExpiry,
            fitnessExpiry,
            status,
            description

        } = req.body;

        // Check existing vehicle

        const vehicleExists = await Vehicle.findOne({ number });

        if (vehicleExists) {

            return res.status(400).json({

                success: false,

                message: "Vehicle already exists."

            });

        }

        const vehicle = await Vehicle.create({

            number,
            type,
            brand,
            model,
            capacity,
            fuelType,
            mileage,
            purchaseDate,
            insuranceExpiry,
            fitnessExpiry,
            status,
            description

        });

        res.status(201).json({

            success: true,

            message: "Vehicle created successfully.",

            data: vehicle

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Get All Vehicles
// GET /api/vehicles
// ==========================================

// const getVehicles = async (req, res) => {

//     try {

//         const page = Number(req.query.page) || 1;

//         const limit = Number(req.query.limit) || 10;

//         const skip = (page - 1) * limit;

//         const search = req.query.search || "";

//         const status = req.query.status || "";

//         let filter = {};

//         if (search) {

//             filter.number = {

//                 $regex: search,

//                 $options: "i"

//             };

//         }

//         if (status) {

//             filter.status = status;

//         }

//         const total = await Vehicle.countDocuments(filter);

//         const vehicles = await Vehicle.find(filter)

//             .skip(skip)

//             .limit(limit)

//             .sort({

//                 createdAt: -1

//             });

//         res.json({

//             success: true,

//             total,

//             page,

//             pages: Math.ceil(total / limit),

//             data: vehicles

//         });

//     }

//     catch (error) {

//         res.status(500).json({

//             success: false,

//             message: error.message

//         });

//     }

// };

// ==========================================
// Get Vehicle By ID
// GET /api/vehicles/:id
// ==========================================

const asyncHandler = require("../utils/asyncHandler");

const getVehicles = asyncHandler(

async(req,res)=>{

const vehicles = await Vehicle.find();

res.json({

success:true,

data:vehicles

});

}

);

// ==========================================
// Update Vehicle
// PUT /api/vehicles/:id
// ==========================================

const updateVehicle = async (req, res) => {

    try {

        const vehicle = await Vehicle.findById(req.params.id);

        if (!vehicle) {

            return res.status(404).json({

                success: false,

                message: "Vehicle not found."

            });

        }

        Object.assign(vehicle, req.body);

        const updatedVehicle = await vehicle.save();

        res.json({

            success: true,

            message: "Vehicle updated successfully.",

            data: updatedVehicle

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Delete Vehicle
// DELETE /api/vehicles/:id
// ==========================================

const deleteVehicle = async (req, res) => {

    try {

        const vehicle = await Vehicle.findById(req.params.id);

        if (!vehicle) {

            return res.status(404).json({

                success: false,

                message: "Vehicle not found."

            });

        }

        await vehicle.deleteOne();

        res.json({

            success: true,

            message: "Vehicle deleted successfully."

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};
const getVehicleById = async (req, res) => {

    try {

        const vehicle = await Vehicle.findById(req.params.id);

        if (!vehicle) {

            return res.status(404).json({

                success: false,

                message: "Vehicle not found"

            });

        }

        res.json({

            success: true,

            data: vehicle

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

module.exports = {

    createVehicle,

    getVehicles,

    getVehicleById,

    updateVehicle,

    deleteVehicle

};