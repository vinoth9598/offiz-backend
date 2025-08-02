const mongoose = require('mongoose') ;

let querySchema = new mongoose.Schema({
    name:String,
    email:String,
    title:String,
    category:String,
    description:String
});

let Staffquery = mongoose.model('Staffquery',querySchema, 'staffquery') ;

module.exports = Staffquery ;