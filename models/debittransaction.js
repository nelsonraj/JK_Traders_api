const mongoose = require('mongoose');

let debittrxn = new mongoose.Schema({
    amount: Number,
    reason: String,
    activeflag: String,
    createddate: Date,
    modifieddate: Date,
    orderdate: Date
})

module.exports = mongoose.model('debittrxn', debittrxn);