const Vehicle = require("../models/Vehicle");
const Driver = require("../models/Driver");
const Trip = require("../models/Trip");
const Fuel = require("../models/Fuel");
const Maintenance = require("../models/Maintenance");

// ==========================================
// Dashboard Analytics
// GET /api/dashboard
// ==========================================

const getDashboard = async (req, res) => {

    try {

        const totalVehicles = await Vehicle.countDocuments();

        const totalDrivers = await Driver.countDocuments();

        const totalTrips = await Trip.countDocuments();

        const runningTrips = await Trip.countDocuments({

            status: "Running"

        });

        const availableVehicles = await Vehicle.countDocuments({

            status: "Available"

        });

        const availableDrivers = await Driver.countDocuments({

            status: "Available"

        });

        // Fuel Cost

        const fuelResult = await Fuel.aggregate([

            {

                $group: {

                    _id: null,

                    total: {

                        $sum: "$cost"

                    }

                }

            }

        ]);

        const totalFuelCost = fuelResult.length

            ? fuelResult[0].total

            : 0;

        // Maintenance Cost

        const maintenanceResult = await Maintenance.aggregate([

            {

                $group: {

                    _id: null,

                    total: {

                        $sum: "$cost"

                    }

                }

            }

        ]);

        const totalMaintenanceCost = maintenanceResult.length

            ? maintenanceResult[0].total

            : 0;

        // Recent Trips

        const recentTrips = await Trip.find()

            .populate("driver", "name")

            .populate("vehicle", "number")

            .sort({

                createdAt: -1

            })

            .limit(5);

        res.json({

            success: true,

            dashboard: {

                totalVehicles,

                totalDrivers,

                totalTrips,

                runningTrips,

                availableVehicles,

                availableDrivers,

                totalFuelCost,

                totalMaintenanceCost

            },

            recentTrips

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

    getDashboard

};