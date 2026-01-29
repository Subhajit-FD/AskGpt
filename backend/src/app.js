const cookieParser = require("cookie-parser");
const express = require("express");
const app = express();
const cors = require("cors");
const path = require("path");

//Middlewares
app.use(cors({
    credentials: true,
    origin: "http://localhost:5173",
}));
app.use(express.json());
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "../public")));


//Routes
app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/chat", require("./routes/chat.routes"));

app.get("*name", (req, res) => {
    res.sendFile(path.join(__dirname, "../public/index.html"));
});


module.exports = app;
