const mongoose = require("mongoose") ;

const studentSchema =new mongoose.Schema({
    username:String,
    email:String,
    passwordHash:String
})

const Student = mongoose.model('Student',studentSchema,'students') 

module.exports = Student ;