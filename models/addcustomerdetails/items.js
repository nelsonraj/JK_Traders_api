const mongoose = require('mongoose');
const Schema = mongoose.Schema;

let Items = new mongoose.Schema({
    itemname: String,
    comments: String,
    created_at: Date,
    modified_at: Date,
    statusflag: String
})

module.exports = mongoose.model('Items', Items);