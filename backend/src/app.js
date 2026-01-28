const cookieParser = require("cookie-parser");
const express = require("express");
const app = express();
const cors = require("cors");

//Middlewares
app.use(cors({
    credentials: true,
    origin: "http://localhost:5173",
}));
app.use(express.json());
app.use(cookieParser());


//Routes
app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/chat", require("./routes/chat.routes"));


module.exports = app;
