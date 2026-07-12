const User = require("../models/User");
const generateToken = require("../utils/generateToken");

// Register
const register = async (req, res) => {

    try {

        console.log("STEP 1");

        const { name, email, password, phone, role } = req.body;

        console.log("STEP 2");

        const exists = await User.findOne({ email });

        console.log("STEP 3");

        if (exists) {

            return res.status(400).json({

                success: false,

                message: "Email already exists"

            });

        }

        console.log("STEP 4");

        const user = new User({

            name,

            email,

            password,

            phone,

            role

        });

        console.log("STEP 5");

        await user.save();

        console.log("STEP 6");

        res.status(201).json({

            success: true,

            token: generateToken(user._id),

            user

        });

    }

    catch(error){

        console.log(error);

        res.status(500).json({

            success:false,

            message:error.message

        });

    }

};
const login = async (req, res) => {

    try {

        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (user && await user.matchPassword(password)) {

            res.json({

                success: true,

                token: generateToken(user._id),

                user

            });

        } else {

            res.status(401).json({

                success: false,

                message: "Invalid Email or Password"

            });

        }

    } catch (error) {

        console.error(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// Profile
const getProfile = async (req, res) => {

    res.json(req.user);

};

module.exports = {

    register,

    login,

    getProfile

};