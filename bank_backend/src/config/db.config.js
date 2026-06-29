const mongoose = require("mongoose");
const config = require("src/config/env.config.js")

async function connectDB(){
    try{
        await mongoose.connect(config.MONGO_URI);

        console.log("DATABASE CONNECTED SUCCESSFULLY")
    }
    catch(err){
        console.error("DATABASE ERROR: ", err)
    }
}

module.exports = connectDB;