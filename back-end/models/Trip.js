const mongoose = require("mongoose");

const tripSchema = new mongoose.Schema(

    {

        vehicle: {

            type: mongoose.Schema.Types.ObjectId,

            ref: "Vehicle",

            required: true

        },

        driver: {

            type: mongoose.Schema.Types.ObjectId,

            ref: "Driver",

            required: true

        },

        source: {

            type: String,

            required: true,

            trim: true

        },

        destination: {

            type: String,

            required: true,

            trim: true

        },

        startDate: {

            type: Date,

            required: true

        },

        endDate: {

            type: Date

        },

        distance: {

            type: Number,

            required: true,

            min: 1

        },

        status: {

            type: String,

            enum: [

                "Pending",

                "Running",

                "Completed",

                "Cancelled"

            ],

            default: "Pending"

        },

        description: {

            type: String,

            default: ""

        }

    },

    {

        timestamps: true

    }

);

module.exports = mongoose.model("Trip", tripSchema);