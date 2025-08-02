
let Assignment = require('../models/staff/assignment') ;
let assignmentRouter = require('express').Router() ;
const multer = require('multer');

const storage = multer.diskStorage({
    destination:function(req, file, cb){
        cb(null, './files')
    },
    filename:function(req,file,cb){
        const uniqueSuffix = Date.now() ;
        cb(null, uniqueSuffix + file.originalname) ;
    },
});

const upload = multer({storage:storage}) ;

assignmentRouter.post('/', upload.single('file'), async(request,response)=>{

    console.log(request.file) ;
    
    let title = request.body.title 
    let fileName = request.file.filename ;

    let assignments = new Assignment({
        title:title,
        pdf : fileName
    });

    let assign = await assignments.save() ;

    response.status(200).json(assign) 

});

assignmentRouter.get('/',async(request,response)=>{

    await Assignment.find({},{})
        .then((assign)=>{
            response.status(201).json(assign)
        })
});

assignmentRouter.delete('/:id', async(request,response)=>{
    let id = request.params.id ;

    await Assignment.findByIdAndDelete(id)
        .then((deleteFile)=>{
            response.status(204).json({
                message:"file delete success",deleteFile
            }) ;
        })
        .catch((err)=>{
            response.status(500).json({
                message:"file delete failed",err
            }) ;
        })
})

module.exports = assignmentRouter ;