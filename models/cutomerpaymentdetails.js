const mongoose = require('mongoose');

let custpaydetails = new mongoose.Schema({
    orderitemid: String,
    payamount: Number,
    balanceamount: Number,
    createddate: Date,
    modifieddate: Date
})

module.exports = mongoose.model('custpaydetails', custpaydetails);