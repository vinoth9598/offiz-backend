
const Student = require('../models/studentLogin') ;
const studentLoginRouter = require('express').Router() ;
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken') ;
const config = require('../utils/config') ;

studentLoginRouter.post('/login',async(request,response)=>{
    let { email, password } = request.body ;

    let studentEmail = await Student.findOne({email}) ;

    if(!studentEmail){
        response.status(401).json({
            message:"student is not exists"
        })
    };

    let isAuthenticated = await bcrypt.compare(password, studentEmail.passwordHash) ;

    if(!isAuthenticated){
        response.status(401).json({
            message:"password is incorrect"
        })
    }

    let payload = {
        username:studentEmail.email,
        id:studentEmail._id
    };

    let token = jwt.sign(payload, config.SECRET, {expiresIn:'1h'});

    response.status(200).json({
        token,username:studentEmail.email,name:studentEmail.name
    });

})

module.exports = studentLoginRouter;
