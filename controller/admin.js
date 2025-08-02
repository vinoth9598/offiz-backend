
const Admin = require('../models/adminLogin');
const adminRouter = require("express").Router() ;
const bcrypt = require('bcrypt');

adminRouter.post('/',async(request,response)=>{
    let {username,email, password} = request.body ;

    let passwordHash = await bcrypt.hash(password, 10) ;

    let newAdmin = new Admin({
        username,
        email,
        passwordHash
    });

    let admin = await newAdmin.save() ;

    response.json(admin)

})

adminRouter.get('/',(request,response)=>{
    Admin.find({},{})
        .then((admin)=>{
            response.status(200).json(admin)
        })
})

module.exports = adminRouter ;