
const mongoose = require('mongoose') ;

const studentSchema = new mongoose.Schema({
    name:String,
    email:String,
    number:String,
    course:String,
    status:{
        type:String,
        default :null
    }
})

const Students = mongoose.model('Students',studentSchema, 'studentlist');

module.exports = Students ;