const { response } = require('express');
const Staffquery = require('../models/staff/query') ;
const staffQueryRouter = require('express').Router() ;

staffQueryRouter.post('/',async(request,response)=>{
    let {name, email, title, category, description} = request.body ;

    let staffQuery = new Staffquery({
        name,
        email,
        title,
        category,
        description
    });

    let query = await staffQuery.save() ;

    response.status(200).json(query) ;
});

staffQueryRouter.get('/',async(request,response) =>{
    await Staffquery.find({},{})
        .then((query)=>{
            response.status(201).json(query)
        })
        .catch((err)=>{
            response.status(500).json({
                message:"error in fetching queries",err
            })
        })
});

module.exports = staffQueryRouter ;