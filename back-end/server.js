const logger = require("./middleware/loggerMiddleware");
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");
const path = require("path");
const {

    notFound,

    errorHandler

} = require("./middleware/errorMiddleware");

dotenv.config();

connectDB();

const app = express();

app.use(cors());

app.use(express.json());
app.use(logger);

// Routes

app.use("/api/auth", require("./routes/authRoutes"));

app.use("/api/vehicles", require("./routes/vehicleRoutes"));

app.use("/api/drivers", require("./routes/driverRoutes"));
app.use("/api/trips", require("./routes/tripRoutes"));
app.use("/api/maintenance", require("./routes/maintenanceRoutes"));
app.use("/api/fuel", require("./routes/fuelRoutes"));
app.use("/api/dashboard", require("./routes/dashboardRoutes"));
app.use("/api/reports", require("./routes/reportRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use(

    "/uploads",

    express.static(

        path.join(__dirname, "uploads")

    )

);
app.use("/api/upload", require("./routes/uploadRoutes"));
// Home Route

app.get("/", (req, res) => {

    res.json({

        success: true,

        message: "🚍 TransitOps Backend Running"

    });

});

// 404 Route

app.use((req, res) => {

    res.status(404).json({

        success: false,

        message: "Route Not Found"

    });

});
app.use(notFound);

app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(`🚀 Server running on http://localhost:${PORT}`);

});