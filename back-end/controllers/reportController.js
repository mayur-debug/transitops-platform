const Trip = require("../models/Trip");
const Fuel = require("../models/Fuel");
const Maintenance = require("../models/Maintenance");
const PDFDocument = require("pdfkit");
const ExcelJS = require("exceljs");
const path = require("path");
const fs = require("fs");
// ==========================================
// Reports Dashboard
// GET /api/reports
// ==========================================

const getReports = async (req, res) => {

    try {

        const from = req.query.from;

        const to = req.query.to;

        let filter = {};

        if (from && to) {

            filter.createdAt = {

                $gte: new Date(from),

                $lte: new Date(to)

            };

        }

        // Total Trips

        const totalTrips = await Trip.countDocuments(filter);

        // Fuel Expense

        const fuelData = await Fuel.aggregate([

            {

                $match: filter

            },

            {

                $group: {

                    _id: null,

                    total: {

                        $sum: "$cost"

                    }

                }

            }

        ]);

        // Maintenance Expense

        const maintenanceData = await Maintenance.aggregate([

            {

                $match: filter

            },

            {

                $group: {

                    _id: null,

                    total: {

                        $sum: "$cost"

                    }

                }

            }

        ]);

        const fuelExpense = fuelData.length

            ? fuelData[0].total

            : 0;

        const maintenanceExpense = maintenanceData.length

            ? maintenanceData[0].total

            : 0;

        // Dummy Revenue

        const revenue = totalTrips * 5000;

        // Table Data

        const reports = await Trip.find(filter)

            .populate("driver", "name")

            .populate("vehicle", "number")

            .sort({

                createdAt: -1

            });

        const table = reports.map(trip => ({

            date: trip.startDate,

            vehicle: trip.vehicle?.number,

            driver: trip.driver?.name,

            trips: 1,

            fuel: 0,

            maintenance: 0,

            revenue: 5000

        }));

        // Monthly Chart

        const monthlyTrips = await Trip.aggregate([

            {

                $group: {

                    _id: {

                        month: {

                            $month: "$createdAt"

                        }

                    },

                    total: {

                        $sum: 1

                    }

                }

            },

            {

                $sort: {

                    "_id.month": 1

                }

            }

        ]);

        const months = [

            "Jan",

            "Feb",

            "Mar",

            "Apr",

            "May",

            "Jun",

            "Jul",

            "Aug",

            "Sep",

            "Oct",

            "Nov",

            "Dec"

        ];

        const chart = {

            months: monthlyTrips.map(item =>

                months[item._id.month - 1]

            ),

            trips: monthlyTrips.map(item => item.total),

            fuel: fuelExpense,

            maintenance: maintenanceExpense

        };

        res.json({

            success: true,

            summary: {

                totalTrips,

                fuelExpense,

                maintenanceExpense,

                revenue

            },

            reports: table,

            chart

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
// Export PDF (Placeholder)
// ==========================================

const exportPDF = async (req, res) => {

    try {

        const trips = await Trip.find()

            .populate("driver", "name")

            .populate("vehicle", "number");

        const exportDir = path.join(__dirname, "../exports/pdf");

        if (!fs.existsSync(exportDir)) {

            fs.mkdirSync(exportDir, { recursive: true });

        }

        const fileName = `Trip_Report_${Date.now()}.pdf`;

        const filePath = path.join(exportDir, fileName);

        const doc = new PDFDocument({

            margin: 40,

            size: "A4"

        });

        const stream = fs.createWriteStream(filePath);

        doc.pipe(stream);

        doc.fontSize(22);

        doc.text("TransitOps Trip Report");

        doc.moveDown();

        doc.fontSize(12);

        trips.forEach((trip, index) => {

            doc.text(`Trip ${index + 1}`);

            doc.text(`Vehicle : ${trip.vehicle?.number}`);

            doc.text(`Driver  : ${trip.driver?.name}`);

            doc.text(`Source  : ${trip.source}`);

            doc.text(`Destination : ${trip.destination}`);

            doc.text(`Distance : ${trip.distance} KM`);

            doc.text(`Status : ${trip.status}`);

            doc.moveDown();

        });

        doc.end();

        stream.on("finish", () => {

            res.download(filePath);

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
// Export Excel (Placeholder)
// ==========================================

const exportExcel = async (req, res) => {

    try {

        const workbook = new ExcelJS.Workbook();

        const sheet = workbook.addWorksheet("Trips");

        sheet.columns = [

            {

                header: "Vehicle",

                key: "vehicle",

                width: 20

            },

            {

                header: "Driver",

                key: "driver",

                width: 25

            },

            {

                header: "Source",

                key: "source",

                width: 20

            },

            {

                header: "Destination",

                key: "destination",

                width: 20

            },

            {

                header: "Distance",

                key: "distance",

                width: 15

            },

            {

                header: "Status",

                key: "status",

                width: 20

            }

        ];

        const trips = await Trip.find()

            .populate("driver", "name")

            .populate("vehicle", "number");

        trips.forEach((trip) => {

            sheet.addRow({

                vehicle: trip.vehicle?.number,

                driver: trip.driver?.name,

                source: trip.source,

                destination: trip.destination,

                distance: trip.distance,

                status: trip.status

            });

        });

        const exportDir = path.join(__dirname, "../exports/excel");

        if (!fs.existsSync(exportDir)) {

            fs.mkdirSync(exportDir, { recursive: true });

        }

        const fileName = `Trip_Report_${Date.now()}.xlsx`;

        const filePath = path.join(exportDir, fileName);

        await workbook.xlsx.writeFile(filePath);

        res.download(filePath);

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

module.exports = {

    getReports,

    exportPDF,

    exportExcel

};