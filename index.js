
const app = require('./server');
const mongoose = require("mongoose");
const config = require('./utils/config');

console.log("connect to mongoose",config.MONGODB_URI);

mongoose.connect(config.MONGODB_URI)
    .then(()=>{
        console.log("Connected to Database");

        app.listen(config.PORT,()=>{
            console.log(`Server running at port ${config.PORT}`);
        })
    })
    .catch((err)=>{
        console.log("database not connected",err);
    })