const mongoose = require('mongoose');
const moment = require('moment')
const products = require('../../models/products');
const customer = require('../../models/customer');
// const customer = require('../../models')


exports.getproduct = (req, res) => {
    products.find({"activeflag": "Y"}, function(err, users) {
        if (!err)
            return res.json({ "statusCode": 200, "details": users });
        else
            return res.json({ "statusCode": 500, "StatusMessage": "Record Not Found" });
    });
}

exports.getcustomer = (req, res) => {
    customer.find({"activeflag": "Y"}, function(err, users) {

        console.log(users);
        if (!err)
            return res.json({ "statusCode": 200, "details": users });
        else
            return res.json({ "statusCode": 500, "StatusMessage": "Record Not Found" });
    });
}















