
const mongoose = require("mongoose") ;

let staffSchema = new mongoose.Schema({
    name:String,
    email:String,
    education:String,
    trainer:String,
    salary:String,
    joindate:String
})

const Staffs = mongoose.model('Staffs',staffSchema,'staffs');

module.exports = Staffs ;