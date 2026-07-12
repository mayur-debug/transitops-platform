const Fuel = require("../models/Fuel");
const Vehicle = require("../models/Vehicle");

// ==========================================
// Create Fuel Record
// ==========================================

const createFuel = async (req, res) => {

    try {

        const vehicle = await Vehicle.findById(req.body.vehicle);

        if (!vehicle) {

            return res.status(404).json({

                success: false,

                message: "Vehicle not found"

            });

        }

        const fuel = await Fuel.create(req.body);

        res.status(201).json({

            success: true,

            message: "Fuel record created successfully",

            data: fuel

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
// Get All Fuel Records
// ==========================================

const getFuelRecords = async (req, res) => {

    try {

        const page = Number(req.query.page) || 1;

        const limit = Number(req.query.limit) || 10;

        const skip = (page - 1) * limit;

        const search = req.query.search || "";

        let filter = {};

        if (search) {

            filter.station = {

                $regex: search,

                $options: "i"

            };

        }

        const total = await Fuel.countDocuments(filter);

        const records = await Fuel.find(filter)

            .populate("vehicle", "number type")

            .skip(skip)

            .limit(limit)

            .sort({

                date: -1

            });

        res.json({

            success: true,

            total,

            page,

            pages: Math.ceil(total / limit),

            data: records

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
// Get Fuel By ID
// ==========================================

const getFuelById = async (req, res) => {

    try {

        const fuel = await Fuel.findById(req.params.id)

            .populate("vehicle", "number type");

        if (!fuel) {

            return res.status(404).json({

                success: false,

                message: "Fuel record not found"

            });

        }

        res.json({

            success: true,

            data: fuel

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
// Update Fuel
// ==========================================

const updateFuel = async (req, res) => {

    try {

        const fuel = await Fuel.findByIdAndUpdate(

            req.params.id,

            req.body,

            {

                new: true,

                runValidators: true

            }

        );

        if (!fuel) {

            return res.status(404).json({

                success: false,

                message: "Fuel record not found"

            });

        }

        res.json({

            success: true,

            message: "Fuel updated successfully",

            data: fuel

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
// Delete Fuel
// ==========================================

const deleteFuel = async (req, res) => {

    try {

        const fuel = await Fuel.findByIdAndDelete(req.params.id);

        if (!fuel) {

            return res.status(404).json({

                success: false,

                message: "Fuel record not found"

            });

        }

        res.json({

            success: true,

            message: "Fuel deleted successfully"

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

    createFuel,

    getFuelRecords,

    getFuelById,

    updateFuel,

    deleteFuel

};