const mongoose = require('mongoose');

let purchaseitems = new mongoose.Schema({
    itemname: String,
    price: Number,
    purchasefrom: String,
    qty: Number,
    measure: String,
    itemstatus: String,
    activeflag: String,
    createddate: Date,
    modifieddate: Date,
    orderdate: Date
})

module.exports = mongoose.model('purchaseitems', purchaseitems);