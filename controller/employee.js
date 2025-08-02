
const Employee = require('../models/employeeLogin') ;

const employeeRouter = require("express").Router() ;
const bcrypt = require('bcrypt') ;

employeeRouter.post('/',async(request,response)=>{
    let {username,email,password} = request.body ;

    let passwordHash = await bcrypt.hash(password, 10) ;

    let newEmployee = new Employee({
        username ,
        email,
        passwordHash
    }) ;
    
    let employee = await newEmployee.save() ;

    response.json(employee);
});

employeeRouter.get('/',(request,response)=>{

    Employee.find({},{})
        .then((employee)=>{
            response.status(200).json(employee);
        })
})

module.exports = employeeRouter ;