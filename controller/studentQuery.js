const Querystudent = require('../models/student/query');
const studentQueryRouter = require('express').Router() ;

studentQueryRouter.post('/',async(request,response)=>{
    let {name, email, title, category, description} = request.body ;

    let newQuery = new Querystudent({
        name,
        email,
        title,
        category,
        description
    });

    let studentQuery = await newQuery.save() ;

    response.status(200).json(studentQuery) ;

});

studentQueryRouter.get('/', async(request,response)=>{
    await Querystudent.find({}, {}) 
        .then((query)=>{
            response.status(201).json(query) ;
        })
        .catch((err)=>{
            response.status(500).json(err) ;
        })
});




module.exports = studentQueryRouter ;