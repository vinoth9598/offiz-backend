
const studentRouter = require("express").Router() ;
const Student = require('../models/studentLogin');
const bcrypt = require('bcrypt') ;

studentRouter.post('/',async(request,response)=>{
    let {username,email,password} = request.body ;

    let passwordHash = await bcrypt.hash(password, 10) ;

    let newStudent = new Student({
        username,
        email,
        passwordHash
    });

    let student = await newStudent.save() 

    response.json(student);
});

studentRouter.get('/',(request,response)=>{

    Student.find({},{})
        .then((student)=>{
            response.status(200).json(student);
        })
})

module.exports = studentRouter ;
