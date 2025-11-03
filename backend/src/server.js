
const express = require('express');
const dotenv = require("dotenv")
const authRoutes = require("./routes/auth.route.js")
// import authRoutes from "./routes/auth.route.js"

dotenv.config();

const app = express();
const PORT = process.env.PORT ;

// app.use("/api/auth", authRoutes);



app.listen(PORT, () => {
    console.log(`Server running on port ${PORT} `);
})