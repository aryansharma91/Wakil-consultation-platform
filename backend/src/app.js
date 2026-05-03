const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");

// routes
const authRoutes = require("./routes/auth.routes.js");
const userRoutes = require("./routes/user.routes.js");
const caseRoutes = require("./routes/case.routes.js");
const appointmentRoutes = require("./routes/appointment.routes.js");
const blogRoutes = require("./routes/blog.routes.js");

const app = express();

// ✅ Allowed origins
const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:3000",
  "https://wakil-legal-consultation-platform.vercel.app"
];

const corsOptions = {
  origin: function (origin, callback) {
    if (!origin) return callback(null, true);
    if (allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error("Not allowed by CORS"));
  },
  credentials: true
};

// ✅ Handle preflight requests (Express 5 syntax)
app.options("/{*path}", cors(corsOptions));

// ✅ Apply CORS to all routes
app.use(cors(corsOptions));

// ✅ Middlewares
app.use(express.json());
app.use(cookieParser());

// ✅ Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/cases", caseRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/blogs", blogRoutes);

// ✅ Health check route
app.get("/", (req, res) => {
  res.send("Wakeel API running ✅");
});

// ✅ Handle unknown routes
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

module.exports = app;