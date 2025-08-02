const mongoose = require('mongoose') ;

let querySchema = new mongoose.Schema({
    name:String,
    email:String,
    title:String,
    category:String,
    description:String
});

let Querystudent = mongoose.model('Querystudent',querySchema,'querystudent');

module.exports = Querystudent ;