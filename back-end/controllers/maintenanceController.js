const Maintenance = require("../models/Maintenance");
const Vehicle = require("../models/Vehicle");

// ==========================================
// Create Maintenance Record
// ==========================================

const createMaintenance = async (req, res) => {

    try {

        const vehicle = await Vehicle.findById(req.body.vehicle);

        if (!vehicle) {

            return res.status(404).json({

                success: false,

                message: "Vehicle not found"

            });

        }

        const maintenance = await Maintenance.create(req.body);

        res.status(201).json({

            success: true,

            message: "Maintenance record created successfully",

            data: maintenance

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
// Get All Maintenance Records
// ==========================================

const getMaintenances = async (req, res) => {

    try {

        const page = Number(req.query.page) || 1;

        const limit = Number(req.query.limit) || 10;

        const skip = (page - 1) * limit;

        const search = req.query.search || "";

        let filter = {};

        if (search) {

            filter.garage = {

                $regex: search,

                $options: "i"

            };

        }

        const total = await Maintenance.countDocuments(filter);

        const data = await Maintenance.find(filter)

            .populate("vehicle", "number type")

            .skip(skip)

            .limit(limit)

            .sort({

                serviceDate: -1

            });

        res.json({

            success: true,

            total,

            page,

            pages: Math.ceil(total / limit),

            data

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
// Get Maintenance By ID
// ==========================================

const getMaintenanceById = async (req, res) => {

    try {

        const data = await Maintenance.findById(req.params.id)

            .populate("vehicle", "number type");

        if (!data) {

            return res.status(404).json({

                success: false,

                message: "Maintenance record not found"

            });

        }

        res.json({

            success: true,

            data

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
// Update Maintenance
// ==========================================

const updateMaintenance = async (req, res) => {

    try {

        const updated = await Maintenance.findByIdAndUpdate(

            req.params.id,

            req.body,

            {

                new: true,

                runValidators: true

            }

        );

        if (!updated) {

            return res.status(404).json({

                success: false,

                message: "Maintenance record not found"

            });

        }

        res.json({

            success: true,

            message: "Maintenance updated successfully",

            data: updated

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
// Delete Maintenance
// ==========================================

const deleteMaintenance = async (req, res) => {

    try {

        const deleted = await Maintenance.findByIdAndDelete(req.params.id);

        if (!deleted) {

            return res.status(404).json({

                success: false,

                message: "Maintenance record not found"

            });

        }

        res.json({

            success: true,

            message: "Maintenance deleted successfully"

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

    createMaintenance,

    getMaintenances,

    getMaintenanceById,

    updateMaintenance,

    deleteMaintenance

};