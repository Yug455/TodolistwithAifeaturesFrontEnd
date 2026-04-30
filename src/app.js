// main file - FIXED order
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const app = express();

const connectDB = require("./config/db");
connectDB();

// ✅ CORS must be FIRST — before everything else
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// ✅ Then body parsers
app.use(express.json());
app.use(cookieParser());

// routes
const userrouter = require("./routes/user");
const listrouter = require("./routes/list");
const chatrouter = require("./routes/chatbot");

app.use("/user", userrouter);
app.use("/list", listrouter);
app.use("/", chatrouter);

app.listen(3000, () => {
  console.log("server started at 3000");
});