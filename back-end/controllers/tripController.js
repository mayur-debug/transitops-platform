const Trip = require("../models/Trip");
const Driver = require("../models/Driver");
const Vehicle = require("../models/Vehicle");

// ==========================================
// Create Trip
// POST /api/trips
// ==========================================

const createTrip = async (req, res) => {

    try {

        const {

            vehicle,
            driver,
            source,
            destination,
            startDate,
            endDate,
            distance,
            status,
            description

        } = req.body;

        // Check Driver

        const driverExists = await Driver.findById(driver);

        if (!driverExists) {

            return res.status(404).json({

                success: false,

                message: "Driver not found"

            });

        }

        // Check Vehicle

        const vehicleExists = await Vehicle.findById(vehicle);

        if (!vehicleExists) {

            return res.status(404).json({

                success: false,

                message: "Vehicle not found"

            });

        }

        // Check Driver Availability

        if (driverExists.status === "On Trip") {

            return res.status(400).json({

                success: false,

                message: "Driver is already on another trip"

            });

        }

        // Check Vehicle Availability

        if (vehicleExists.status === "On Trip") {

            return res.status(400).json({

                success: false,

                message: "Vehicle is already assigned"

            });

        }

        const trip = await Trip.create({

            vehicle,
            driver,
            source,
            destination,
            startDate,
            endDate,
            distance,
            status,
            description

        });

        // Update Driver Status

        driverExists.status = "On Trip";

        await driverExists.save();

        // Update Vehicle Status

        vehicleExists.status = "On Trip";

        await vehicleExists.save();

        const result = await Trip.findById(trip._id)

            .populate("driver", "name phone")

            .populate("vehicle", "number type");

        res.status(201).json({

            success: true,

            message: "Trip created successfully",

            data: result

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
// Get All Trips
// GET /api/trips
// ==========================================

const getTrips = async (req, res) => {

    try {

        const page = Number(req.query.page) || 1;

        const limit = Number(req.query.limit) || 10;

        const skip = (page - 1) * limit;

        const search = req.query.search || "";

        const status = req.query.status || "";

        let filter = {};

        if (status) {

            filter.status = status;

        }

        if (search) {

            filter.$or = [

                {

                    source: {

                        $regex: search,

                        $options: "i"

                    }

                },

                {

                    destination: {

                        $regex: search,

                        $options: "i"

                    }

                }

            ];

        }

        const total = await Trip.countDocuments(filter);

        const trips = await Trip.find(filter)

            .populate(

                "driver",

                "name phone"

            )

            .populate(

                "vehicle",

                "number type"

            )

            .sort({

                createdAt: -1

            })

            .skip(skip)

            .limit(limit);

        res.json({

            success: true,

            total,

            page,

            pages: Math.ceil(total / limit),

            data: trips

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
// Get Trip By ID
// GET /api/trips/:id
// ==========================================

const getTripById = async (req, res) => {

    try {

        const trip = await Trip.findById(req.params.id)

            .populate("driver", "name phone email")

            .populate("vehicle", "number type");

        if (!trip) {

            return res.status(404).json({

                success: false,

                message: "Trip not found"

            });

        }

        res.json({

            success: true,

            data: trip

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
// Update Trip
// PUT /api/trips/:id
// ==========================================

const updateTrip = async (req, res) => {

    try {

        const trip = await Trip.findById(req.params.id);

        if (!trip) {

            return res.status(404).json({

                success: false,

                message: "Trip not found"

            });

        }

        const previousStatus = trip.status;

        Object.assign(trip, req.body);

        const updatedTrip = await trip.save();

        // Update Driver & Vehicle status when trip completes

        if (

            previousStatus !== "Completed" &&

            updatedTrip.status === "Completed"

        ) {

            await Driver.findByIdAndUpdate(

                updatedTrip.driver,

                {

                    status: "Available"

                }

            );

            await Vehicle.findByIdAndUpdate(

                updatedTrip.vehicle,

                {

                    status: "Available"

                }

            );

        }

        const result = await Trip.findById(updatedTrip._id)

            .populate("driver", "name phone")

            .populate("vehicle", "number type");

        res.json({

            success: true,

            message: "Trip updated successfully",

            data: result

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
// Delete Trip
// DELETE /api/trips/:id
// ==========================================

const deleteTrip = async (req, res) => {

    try {

        const trip = await Trip.findById(req.params.id);

        if (!trip) {

            return res.status(404).json({

                success: false,

                message: "Trip not found"

            });

        }

        // Free Driver

        await Driver.findByIdAndUpdate(

            trip.driver,

            {

                status: "Available"

            }

        );

        // Free Vehicle

        await Vehicle.findByIdAndUpdate(

            trip.vehicle,

            {

                status: "Available"

            }

        );

        await trip.deleteOne();

        res.json({

            success: true,

            message: "Trip deleted successfully"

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

    createTrip,

    getTrips,

    getTripById,

    updateTrip,

    deleteTrip

};