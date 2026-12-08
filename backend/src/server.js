require("dotenv").config();

const express = require("express");
const http = require("http");
const cors = require("cors");

const connectDB = require("./config/db");

const orderRoutes = require("./routes/order.routes");
const analyticsRoutes = require("./routes/analytics.routes");
const archiveRoutes = require("./routes/archive.routes");

const {
    initSocket,
} = require("./socket/socket");

const app = express();

// ===============================
// Database
// ===============================

connectDB();

// ===============================
// CORS
// ===============================

const allowedOrigins = [
    "https://multi-store-order-management-system.vercel.app",
    process.env.FRONTEND_URL
].filter(Boolean);

console.log("Allowed CORS origins:", allowedOrigins);

app.use(
    cors({
        origin: function (origin, callback) {

            // Allow requests without an Origin
            // (Postman, mobile apps, etc.)
            if (!origin) {
                return callback(null, true);
            }

            if (allowedOrigins.includes(origin)) {
                return callback(null, true);
            }

            console.log("Blocked CORS origin:", origin);

            return callback(
                new Error("Not allowed by CORS")
            );
        },

        methods: [
            "GET",
            "POST",
            "PATCH",
            "PUT",
            "DELETE",
            "OPTIONS"
        ],

        credentials: true
    })
);

// ===============================
// Middleware
// ===============================

app.use(express.json());

// ===============================
// Routes
// ===============================

app.use("/orders", orderRoutes);

app.use("/analytics", analyticsRoutes);

app.use("/archive-orders", archiveRoutes);

// ===============================
// Root Route
// ===============================

app.get("/", (req, res) => {
    res.json({
        message: "Server Running"
    });
});

// ===============================
// HTTP Server
// ===============================

const server = http.createServer(app);

// ===============================
// Socket.IO
// ===============================

initSocket(server);

// ===============================
// Start Server
// ===============================

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
    console.log(`Server Started on port ${PORT}`);
});
