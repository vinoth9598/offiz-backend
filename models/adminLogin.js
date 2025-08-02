const mongoose = require("mongoose") ;

const adminSchema = new mongoose.Schema({
    username:String,
    email:String,
    passwordHash:String
})

const Admin = mongoose.model("Admin",adminSchema,'admins') 


module.exports = Admin ;