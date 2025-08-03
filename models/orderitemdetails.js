const mongoose = require('mongoose');

let addtodayorder = new mongoose.Schema({
    customername: String,
    orderitem: String,
    orderqty: Number,
    ordermeasure: String,
    orderamount: Number,
    orderbalanceamount: Number,
    ordertotalamount: Number,
    purchasefrom: String,
    purchaseitem: String,
    purchaseqty: Number,
    purchasemeasure: String,
    purchaseamount: Number,
    profitamount: Number,
    paidamount: Number,
    balanceamount: Number,
    comments: String,
    paymentflag: Boolean,
    orderdate: Date,
    createddate: Date,
    modifieddate: Date
})

module.exports = mongoose.model('orderdetails', addtodayorder);