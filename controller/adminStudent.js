const Students = require('../models/admin/adminStudent');
const studentlistRouter = require('express').Router() ;

studentlistRouter.post('/',async(request,response)=>{
    const {name, email, number, course, status} = request.body ;

    let newStudent = new Students({
        name,
        email,
        number,
        course,
        status
    });

    let student = await newStudent.save() ;

    response.status(200).json(student) ;
});

studentlistRouter.get('/',(request,response)=>{
    Students.find({},{})
        .then((list)=>{
            response.status(200).json(list)
        })
});

studentlistRouter.delete('/:id',(request,response)=>{
    let id = request.params.id ;

    Students.findByIdAndDelete(id)
        .then((deleteStudent)=>{
            response.status(204).json({
                message:"student deleted success",deleteStudent
            });
        })
        .catch((error)=>{
            response.status(500).json({
                message:"student deleted failed",error
            })
        })
    
});

studentlistRouter.put('/update/:id',async(request,response)=>{
    let id = request.params.id ;
    let {status} = request.body ;

    let updatedStudent = await Students.findByIdAndUpdate(id, {status}, {new:true})
        
    response.status(200).json({
        message:"update student success",updatedStudent
    });
    
});

module.exports = studentlistRouter ;