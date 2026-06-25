const mongoose = require("mongoose");
const connectDB = async() => {
    try {
        await mongoose.connect("mongodb://localhost:27017/example_nosql");
        console.log("Connected to MongoDB sucessfuly");
    } catch (error){
        console.error("Error connecting MongoDB", error);
        process.exit(1);//Terminates the application in case of connection failure
        
    }
}

module.exports = connectDB;