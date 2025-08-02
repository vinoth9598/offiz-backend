const Employee = require('../models/employeeLogin');
const bcrypt = require('bcrypt');
const jwt = require("jsonwebtoken");
const config = require('../utils/config');
const employeeLoginRouter = require('express').Router();

employeeLoginRouter.post('/login',async(request,response)=>{
    let { email, password } = request.body ;

    let employeeLogin = await Employee.findOne({email}) ;

    if(!employeeLogin){
        response.status(401).json({
            message:"username is not exists"
        })
    };

    let isAuthenticated = await bcrypt.compare(password , employeeLogin.passwordHash) ;

    if(!isAuthenticated){
        response.status(401).json({
            message:"password is incorrect"
        })
    }

    let payload = {
        username:employeeLogin.email,
        id:employeeLogin._id
    };

    let token = jwt.sign(payload,config.SECRET,{expiresIn:'1h'})

    response.status(200).json({
        token,username:employeeLogin.email, name:employeeLogin.name
    });
})

module.exports = employeeLoginRouter ;