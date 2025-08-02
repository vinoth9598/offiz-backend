const Admin = require('../models/adminLogin');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const adminLoginRouter= require('express').Router() ;
const config = require('../utils/config');


adminLoginRouter.post('/login', async(request,response)=>{

    let {email, password} = request.body ;

    let adminEmail = await Admin.findOne({email}) ;

    if(!adminEmail){
        response.status(401).json({
            message:"Admin user not exists"
        })
    };

    let isAuthenticated = await bcrypt.compare(password, adminEmail.passwordHash);

    if(!isAuthenticated){
        response.status(401).json({
            message:"password is incorrect"
        }) 
    }

    let payload ={
        username:adminEmail.email ,
        id:adminEmail._id 
    }

    let token = jwt.sign(payload, config.SECRET, {expiresIn:'1h'}) ;

    response.status(200).json({
       message:"login success", token, username:adminEmail.email, name:adminEmail.name 
    });

})


module.exports = adminLoginRouter ;

