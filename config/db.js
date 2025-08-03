var mongoose = require('mongoose');
mongoose.connect('mongodb://localhost:27017/annai_agencys_2023', {
    useNewUrlParser: true ,
    useCreateIndex: true,
    useUnifiedTopology: true,
    useFindAndModify: true,
    autoIndex: false });

var db = mongoose.connection;

exports = module.exports = db;