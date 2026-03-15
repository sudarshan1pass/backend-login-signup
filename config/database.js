const mongoose = require("mongoose");


exports.connectDB = () => {
    console.log(process.env.DATABASE_URL)
    mongoose.connect(
        process.env.DATABASE_URL
    )
    .then(() => {
        console.log("MongoDB connected successfully");
    })
    .catch((error) => {
        console.log("MongoDB connection error:", error);
    });
};