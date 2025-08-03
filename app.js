const express = require('express');
const app = express();
const bodyParser = require('body-parser');
require("dotenv").config({path: "credential.env"});
const port = 8091;
var path = require('path');
var db = require('./config/db');
// var msdb = require('./config/mysqldb');

db.on('error', console.error.bind(console, 'Connection Error:'));
 
db.once('open', function() {
  console.log("Successfully connected to MongoDB!");
});

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));

app.use(function(req, res, next) {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
    next();
})
require('./service/routes')(app);

// app.use('', express.static(path.join(__dirname, '/dista')));
// app.get('/', (request, response) => {
//     response.sendfile(path.join(__dirname + '/dista/index.html'));
// })
app.listen(process.env.PORT || port, (err) => {
    if (err) {
        return console.log('something bad happened', err)
    }
    console.log(`server is listening on ${process.env.PORT}`)
})

exports = module.exports = app;