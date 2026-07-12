const mongoose = require("mongoose");

const vehicleSchema = new mongoose.Schema(
    {
        number: {
            type: String,
            required: [true, "Vehicle number is required"],
            unique: true,
            trim: true,
            uppercase: true
        },

        type: {
            type: String,
            required: [true, "Vehicle type is required"],
            enum: ["Bus", "Truck", "Van", "Mini Bus", "Tempo"]
        },

        brand: {
            type: String,
            default: ""
        },

        model: {
            type: String,
            default: ""
        },

        capacity: {
            type: Number,
            required: true,
            min: 1
        },

        fuelType: {
            type: String,
            enum: ["Diesel", "Petrol", "CNG", "Electric"],
            default: "Diesel"
        },

        mileage: {
            type: Number,
            default: 0
        },

        purchaseDate: {
            type: Date
        },

        insuranceExpiry: {
            type: Date
        },

        fitnessExpiry: {
            type: Date
        },

        status: {
            type: String,
            enum: [
                "Available",
                "On Trip",
                "Maintenance",
                "Inactive"
            ],
            default: "Available"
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

module.exports = mongoose.model("Vehicle", vehicleSchema);