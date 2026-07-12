const mongoose = require("mongoose");

const maintenanceSchema = new mongoose.Schema(

    {

        vehicle: {

            type: mongoose.Schema.Types.ObjectId,

            ref: "Vehicle",

            required: true

        },

        serviceType: {

            type: String,

            required: true,

            enum: [

                "Oil Change",

                "Engine Service",

                "Tyre Change",

                "Brake Service",

                "Battery",

                "General Service",

                "Other"

            ]

        },

        garage: {

            type: String,

            required: true,

            trim: true

        },

        serviceDate: {

            type: Date,

            required: true

        },

        nextServiceDate: {

            type: Date

        },

        cost: {

            type: Number,

            required: true,

            min: 0

        },

        status: {

            type: String,

            enum: [

                "Pending",

                "In Progress",

                "Completed"

            ],

            default: "Pending"

        },

        notes: {

            type: String,

            default: ""

        }

    },

    {

        timestamps: true

    }

);

module.exports = mongoose.model("Maintenance", maintenanceSchema);