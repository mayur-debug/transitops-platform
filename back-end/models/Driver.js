const mongoose = require("mongoose");

const driverSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Driver name is required"],
            trim: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },

        phone: {
            type: String,
            required: true,
            unique: true
        },

        licenseNumber: {
            type: String,
            required: true,
            unique: true,
            uppercase: true
        },

        licenseExpiry: {
            type: Date,
            required: true
        },

        address: {
            type: String,
            default: ""
        },

        experience: {
            type: Number,
            default: 0
        },

        salary: {
            type: Number,
            default: 0
        },

        status: {
            type: String,
            enum: [
                "Available",
                "On Trip",
                "Leave",
                "Inactive"
            ],
            default: "Available"
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Driver", driverSchema);