const mongoose = require('mongoose');
const Schema = mongoose.Schema;

let UserDetails = new mongoose.Schema({
    name: String,
    mobileno: Number,
    address: String,
    type: String,
    activeflag: String,
    created_at: Date,
    modified_at: Date,
    statusflag: String
})

module.exports = mongoose.model('userdetails', UserDetails);