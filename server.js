const express = require('express');
const path = require('path');

const server = express();


// Middleware
server.use(express.urlencoded({extended:true}));
server.use(express.static(path.join(__dirname,'public')));

// EJS setup
server.set('view engine','ejs');
server.set('views','view');

// Router
const taskRouter = require('./router/taskRouter');

server.use('/',taskRouter);

// server
server.listen(1200, () => {
    console.log('Server running at http://localhost:1200');
});