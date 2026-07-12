const bcrypt = require("bcryptjs");
const User = require("../models/User");

// ==========================================
// Get Profile
// GET /api/users/profile
// ==========================================

const getProfile = async (req, res) => {

    try {

        const user = await User.findById(req.user._id)

            .select("-password");

        if (!user) {

            return res.status(404).json({

                success: false,

                message: "User not found"

            });

        }

        res.json({

            success: true,

            data: user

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
// Update Profile
// PUT /api/users/profile
// ==========================================

const updateProfile = async (req, res) => {

    try {

        const user = await User.findById(req.user._id);

        if (!user) {

            return res.status(404).json({

                success: false,

                message: "User not found"

            });

        }

        user.name = req.body.name || user.name;

        user.email = req.body.email || user.email;

        user.phone = req.body.phone || user.phone;

        user.language = req.body.language || user.language;

        user.theme = req.body.theme || user.theme;

        user.notifications =

            req.body.notifications || user.notifications;

        await user.save();

        res.json({

            success: true,

            message: "Profile updated successfully",

            data: {

                _id: user._id,

                name: user.name,

                email: user.email,

                phone: user.phone,

                role: user.role,

                language: user.language,

                theme: user.theme,

                notifications: user.notifications

            }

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
// Change Password
// PUT /api/users/change-password
// ==========================================

const changePassword = async (req, res) => {

    try {

        const {

            currentPassword,

            newPassword

        } = req.body;

        const user = await User.findById(req.user._id);

        if (!user) {

            return res.status(404).json({

                success: false,

                message: "User not found"

            });

        }

        const isMatch = await bcrypt.compare(

            currentPassword,

            user.password

        );

        if (!isMatch) {

            return res.status(400).json({

                success: false,

                message: "Current password is incorrect"

            });

        }

        const salt = await bcrypt.genSalt(10);

        user.password = await bcrypt.hash(

            newPassword,

            salt

        );

        await user.save();

        res.json({

            success: true,

            message: "Password changed successfully"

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

    getProfile,

    updateProfile,

    changePassword

};