const mongoose = require('mongoose') ;

let assignmentSchema = new mongoose.Schema({
    title:String,
    pdf:String
});

let Assignment = mongoose.model('Assignment',assignmentSchema, 'assignments');

module.exports = Assignment ;