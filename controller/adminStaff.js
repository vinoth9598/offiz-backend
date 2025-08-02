const staffRouter = require('express').Router() ;
const Staffs = require('../models/admin/adminStaff');

staffRouter.post('/',async(request,response)=>{

    const {name,email,education,trainer,salary,joindate} = request.body ;

    let newStaff = new Staffs({
        name,
        email,
        education,
        trainer,
        salary,
        joindate
    });

    let createstaff = await newStaff.save() ;
    
    response.status(200).json(createstaff);

});

staffRouter.get('/',(request,response)=>{

     Staffs.find({},{})
        .then((staff)=>{
            response.status(201).json(staff)
        })
});

staffRouter.delete('/:id',(request,response)=>{
    let id = request.params.id ;

    Staffs.findByIdAndDelete(id)
        .then((deletedStaff)=>{
            response.status(204).json({
                message:"staff deleted successfully",deletedStaff
            })
        })
        .catch((error)=>{
            response.status(500).json({
                message:"Error in deleting staff",error
            })
        })
})


module.exports = staffRouter ;