const mongoose = require("mongoose");

const fuelSchema = new mongoose.Schema(

    {

        vehicle:{

            type:mongoose.Schema.Types.ObjectId,

            ref:"Vehicle",

            required:true

        },

        date:{

            type:Date,

            required:true

        },

        station:{

            type:String,

            required:true,

            trim:true

        },

        fuelType:{

            type:String,

            enum:[
                "Diesel",
                "Petrol",
                "CNG",
                "Electric"
            ],

            default:"Diesel"

        },

        liters:{

            type:Number,

            required:true,

            min:0

        },

        cost:{

            type:Number,

            required:true,

            min:0

        },

        odometer:{

            type:Number,

            required:true,

            min:0

        },

        payment:{

            type:String,

            enum:[
                "Cash",
                "Card",
                "UPI"
            ],

            default:"Cash"

        },

        notes:{

            type:String,

            default:""

        }

    },

    {

        timestamps:true

    }

);

module.exports = mongoose.model("Fuel", fuelSchema);