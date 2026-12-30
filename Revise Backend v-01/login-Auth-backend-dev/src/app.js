const express = require("express")
const authRoutes = require("./routes/auth.routes")
const cookieparse = require("cookie-parser")

const app = express();
app.use(express.json());
app.use(cookieparse());

app.use("/api/auth", authRoutes)

 
module.exports = app;
