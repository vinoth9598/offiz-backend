const mongoose = require("mongoose") ;

const employeeSchema =new mongoose.Schema({
    username:String,
    email:String,
    passwordHash:String
})

const Employee = mongoose.model('Employee',employeeSchema, 'employees') 

module.exports = Employee ;