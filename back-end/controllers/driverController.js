const Driver = require("../models/Driver");

// ==========================================
// Create Driver
// POST /api/drivers
// ==========================================

const createDriver = async (req, res) => {

    try {

        const {

            name,
            email,
            phone,
            licenseNumber,
            licenseExpiry,
            address,
            experience,
            salary,
            status

        } = req.body;

        const emailExists = await Driver.findOne({ email });

        if (emailExists) {

            return res.status(400).json({

                success: false,

                message: "Email already exists"

            });

        }

        const phoneExists = await Driver.findOne({ phone });

        if (phoneExists) {

            return res.status(400).json({

                success: false,

                message: "Phone number already exists"

            });

        }

        const licenseExists = await Driver.findOne({

            licenseNumber

        });

        if (licenseExists) {

            return res.status(400).json({

                success: false,

                message: "License number already exists"

            });

        }

        const driver = await Driver.create({

            name,
            email,
            phone,
            licenseNumber,
            licenseExpiry,
            address,
            experience,
            salary,
            status

        });

        res.status(201).json({

            success: true,

            message: "Driver created successfully",

            data: driver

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
// Get All Drivers
// GET /api/drivers
// ==========================================

const getDrivers = async (req, res) => {

    try {

        const page = Number(req.query.page) || 1;

        const limit = Number(req.query.limit) || 10;

        const skip = (page - 1) * limit;

        const search = req.query.search || "";

        const status = req.query.status || "";

        let filter = {};

        if (search) {

            filter.$or = [

                {

                    name: {

                        $regex: search,

                        $options: "i"

                    }

                },

                {

                    email: {

                        $regex: search,

                        $options: "i"

                    }

                },

                {

                    licenseNumber: {

                        $regex: search,

                        $options: "i"

                    }

                }

            ];

        }

        if (status) {

            filter.status = status;

        }

        const total = await Driver.countDocuments(filter);

        const drivers = await Driver.find(filter)

            .skip(skip)

            .limit(limit)

            .sort({

                createdAt: -1

            });

        res.json({

            success: true,

            total,

            page,

            pages: Math.ceil(total / limit),

            data: drivers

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
// Get Driver By ID
// GET /api/drivers/:id
// ==========================================

const getDriverById = async (req, res) => {

    try {

        const driver = await Driver.findById(req.params.id);

        if (!driver) {

            return res.status(404).json({

                success: false,

                message: "Driver not found"

            });

        }

        res.json({

            success: true,

            data: driver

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
// Update Driver
// PUT /api/drivers/:id
// ==========================================

const updateDriver = async (req, res) => {

    try {

        const driver = await Driver.findById(req.params.id);

        if (!driver) {

            return res.status(404).json({

                success: false,

                message: "Driver not found"

            });

        }

        Object.assign(driver, req.body);

        const updatedDriver = await driver.save();

        res.json({

            success: true,

            message: "Driver updated successfully",

            data: updatedDriver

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
// Delete Driver
// DELETE /api/drivers/:id
// ==========================================

const deleteDriver = async (req, res) => {

    try {

        const driver = await Driver.findById(req.params.id);

        if (!driver) {

            return res.status(404).json({

                success: false,

                message: "Driver not found"

            });

        }

        await driver.deleteOne();

        res.json({

            success: true,

            message: "Driver deleted successfully"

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

    createDriver,

    getDrivers,

    getDriverById,

    updateDriver,

    deleteDriver

};