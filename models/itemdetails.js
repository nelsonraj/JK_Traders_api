const mongoose = require('mongoose');

let itemdetails = new mongoose.Schema({
    item: String,
    purchasefrom: String,
    purchaseitems: String,
    customerprice: Number,
    purchaseqty: Number,
    totalqty: Number,
    purchasemeasure: String,
    purchaseprice: Number,
    paymentflag: Boolean,
    purchaseamount: Number,
    orderdate: Date,
    createddate: Date,
    modifieddate: Date
})

module.exports = mongoose.model('itemdetails', itemdetails);