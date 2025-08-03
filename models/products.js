const mongoose = require('mongoose');

let products = new mongoose.Schema({
    name: String,
    saleprice: Number,
    purchaseprice: Number,
    purchasefrom: String,
    valuecode: String,
    totalqty: Number,
    avlqty: Number,
    itemcode: String,
    activeflag: String,
    createddate: Date,
    modifieddate: Date,
    orderdate: Date
})

module.exports = mongoose.model('products', products);