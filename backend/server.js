require("dotenv").config();
const express = require("express");
const path = require("path");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const connectDB = require("./config/database");

const app = express();
app.disable("x-powered-by");
app.use(cors({
  origin: process.env.CLIENT_ORIGIN || "http://localhost:3000"
}));
app.use(express.json({ limit: "20kb" }));
app.use("/api/auth", rateLimit({ windowMs: 15 * 60 * 1000, limit: 60 }), require("./routes/authRoutes"));

app.get("/api/health", (req, res) => res.json({ status: "ok", app: "AKLATAN API" }));
app.use("/api/members", require("./routes/memberRoutes"));
app.use("/api/books", require("./routes/bookRoutes"));
app.use("/api/transactions", require("./routes/transactionRoutes"));

app.use(express.static(path.join(__dirname, "../public")));
app.get("*", (req, res) => res.sendFile(path.join(__dirname, "../public/index.html")));

app.use((err, req, res, next) => {
  console.error(err);
  if (err.code === 11000) return res.status(409).json({ message: "A record with that unique value already exists." });
  if (err.name === "ValidationError") return res.status(400).json({ message: err.message });
  if (err.name === "CastError") return res.status(400).json({ message: "Invalid record ID." });
  res.status(500).json({ message: "Server error. Check the backend terminal for details." });
});

const PORT = process.env.PORT || 3000;
connectDB()
  .then(() => app.listen(PORT, "0.0.0.0", () => console.log(`AKLATAN running on http://localhost:${PORT}`)))
  .catch(error => {
    console.error("Could not start AKLATAN:", error.message);
    process.exit(1);
  });
