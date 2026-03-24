const express = require("express");
const connectDB = require("./config/db");
const cors = require("cors");
const cookieParser = require("cookie-parser");
require("dotenv").config();

const noteRouter = require("./routes/noteRoutes.js");
const authRouter = require("./routes/authRoutes.js");

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type"],
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());

app.get("/", (req, res) => {
  res.send("Server is alive");
});

app.get("/test", (req, res) => {
  res.send("API Working");
});

app.use((req, res, next) => {
  console.log("Request received:", req.method, req.url);
  next();
});

connectDB();

app.use("/api/auth", authRouter);
app.use("/api/notes", noteRouter);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
