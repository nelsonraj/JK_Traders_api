const mongoose = require('mongoose');
const Schema = mongoose.Schema;

let Measurement = new mongoose.Schema({
    shopname: String,
    name: String,
    phonenumber: Number,
    address: String,
    created_at: Date,
    modified_at: Date,
    statusflag: String
})

module.exports = mongoose.model('Measurement', Measurement);