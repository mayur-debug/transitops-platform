const uploadFile = async (req, res) => {

    try {

        if (!req.file) {

            return res.status(400).json({

                success: false,

                message: "No file uploaded"

            });

        }

        res.status(201).json({

            success: true,

            message: "File uploaded successfully",

            file: {

                filename: req.file.filename,

                path: req.file.path,

                size: req.file.size,

                mimetype: req.file.mimetype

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

module.exports = {

    uploadFile

};