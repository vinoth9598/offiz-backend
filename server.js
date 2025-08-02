const express = require("express") ;
const cors = require('cors');
const adminRouter = require("./controller/admin");
const employeeRouter = require("./controller/employee");
const studentRouter = require("./controller/student");
const app = express() ;
const adminLoginRouter = require('./controller/adminLogin');
const employeeLoginRouter = require('./controller/employeeLogin');
const studentLoginRouter = require('./controller/studentLogin');
const staffRouter = require('./controller/adminStaff');
const studentlistRouter = require('./controller/adminStudent') ;
const assignmentRouter = require('./controller/assignment');
const staffQueryRouter = require('./controller/staffQuery') ;
const studentQueryRouter = require("./controller/studentQuery");

// middleware
app.use(cors());
app.use(express.json());
app.use('/files', express.static('files'))


app.use('/admin', adminRouter) ;
app.use('/employee', employeeRouter);
app.use('/student', studentRouter) ;
app.use('/admin',adminLoginRouter);
app.use('/employee',employeeLoginRouter) ;
app.use('/student',studentLoginRouter) ;
app.use('/newstaff',staffRouter) ;
app.use('/studentlist',studentlistRouter) ;
app.use('/student',assignmentRouter) ;
app.use('/staffquery',staffQueryRouter) ;
app.use('/studentquery',studentQueryRouter) ;
app.use('/upload-files',assignmentRouter) ;

module.exports = app ;