const express = require("express");
const connectDB = require("./setting/db");
const userRoutes = require("./routes/userRoutes");
const app = express();
const PORT = 3333;

//Connecting MongoDB
connectDB();

//middleware for JSON Intrepretation
app.use(express.json());

//Routes
app.use("/users", userRoutes);

//run server
app.listen(PORT, () => {
    console.log(`Server running from http://localhost:${PORT}`);
});