const mongoose = require('mongoose');
const Schema = mongoose.Schema;

let Brand = new mongoose.Schema({
    brandname: String,
    comments: String,
    created_at: Date,
    modified_at: Date,
    statusflag: String
})

module.exports = mongoose.model('Brand', Brand);