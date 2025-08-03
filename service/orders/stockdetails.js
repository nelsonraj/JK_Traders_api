const mongoose = require('mongoose');
const moment = require('moment')
const products = require('../../models/products');
const purchaseitems = require('../../models/purchaseitems');
const debittrxn = require('../../models/debittransaction');
const userdetails = require('../../models/customer');


exports.getCementStock = async (req, res) => {

    let cond = {};
    let cond1 = {};
    cond.activeflag = 'Y';
    cond.itemcode = 'CMT';
    cond1.orderdate = { '$gt': new Date('2022-08-31') };
    await products.aggregate([
        { "$match": cond },
        {
            $lookup:
            {
                from: "orderdetails",
                localField: "valuecode",
                foreignField: "orderitem",
                as: "orderitem1"
            },
        },
        {
            $unwind: { path: "$orderitem1", preserveNullAndEmptyArrays: true }
        },
        {
            "$match": {
                'orderitem1.orderdate': {
                    $gt: new Date("2022-08-31")
                }
            }
        },
        {
            $project: {
                _id: 1,
                name: 1,
                purchasefrom: 1,
                totalqty: 1,
                avlqty: 1,
                orderdate: 1,
                orderitem1: 1
            }
        },
        {
            "$group": {
                "_id": "$_id",
                "name": { $first: "$name" },
                "purchasefrom": { $first: "$purchasefrom" },
                "avlqty": { $first: "$avlqty" },
                "totalqty": { $first: "$totalqty" },
                "orderdate": { $first: "$orderdate" },
                "items": { $first: "$orderitem1" },
                items: {
                    $push: "$orderitem1"
                },
            }
        },
        { $sort: { orderdate: 1 } },
    ]).exec((err, docs) => {
        if (err) throw err;
        return res.send(docs);
    })
}

exports.getPurchaseSand = async (req, res) => {

    let cond = {};
    cond.activeflag = 'Y';
    cond.itemstatus = 'N';
    cond.orderdate = { '$gt': new Date('2022-08-31') };

    await purchaseitems.aggregate([
        { "$match": cond },
        {
            $lookup:
            {
                from: "products",
                localField: "itemname",
                foreignField: "valuecode",
                as: "name"
            },
        },
        {
            $unwind: { path: "$name", preserveNullAndEmptyArrays: true }
        },
        {
            $project: {
                _id: 1,
                orderdate: 1,
                purchasefrom: 1,
                orderitem: "$name.name",
                qty: 1,
                measure: 1,
                itemstatus: 1,
                price: 1,
            }
        },
        { $sort: { orderdate: 1 } },
    ]).exec((err, docs) => {
        if (err) throw err;

        return res.send(docs);
    })
}

exports.getProductsDetails = async (req, res) => {

    let cond = {};
    cond.activeflag = 'Y';
    await products.aggregate([
        { "$match": cond },
        // {
        //     $lookup:
        //     {
        //         from: "products",
        //         localField: "itemname",
        //         foreignField: "valuecode",
        //         as: "name"
        //     },
        // },
        // {
        //     $unwind: { path: "$name", preserveNullAndEmptyArrays: true }
        // },
        {
            $project: {
                _id: 1,
                name: 1,
                saleprice: 1,
                purchaseprice: 1,
                purchasefrom: 1,
                totalqty: 1,
                avlqty: 1,
            }
        },
        { $sort: { orderdate: 1 } },
    ]).exec((err, docs) => {
        if (err) throw err;

        return res.send(docs);
    })
}

exports.addDebitTrxn = async (req, res) => {
    let input = {};
    input.amount = req.body.amount;
    input.reason = req.body.reason;
    input.orderdate = moment().format('YYYY-MM-DD');
    input.activeflag = 'Y';
    let sdebititem = new debittrxn(input);
    sdebititem.save(function (err, book) {
        if (err) return res.json({ "statusCode": 500, "StatusMessage": "Error" });;
        return res.json({ "statusCode": 200, "StatusMessage": "sucessfully saved" });
    });

};

exports.getDebitTrxn = async (req, res) => {
    let cond = {};
    debittrxn.find(cond, function (err, docs) {
        return res.json(docs);
    });
};

exports.addCustomer = async (req, res) => {
    let input = {};
    input.name = req.body.name;
    input.mobileno = req.body.mobileno;
    input.address = req.body.address;
    input.type = req.body.type;
    input.activeflag = 'Y';

    input.orderdate = moment().format('YYYY-MM-DD');
    let addcustdet= new userdetails(input);
    addcustdet.save(function (err, book) {
        if (err) return res.json({ "statusCode": 500, "StatusMessage": "Error" });;
        return res.json({ "statusCode": 200, "StatusMessage": "sucessfully saved" });
    });

};

exports.getCustomer = async (req, res) => {
    let cond = {};
    userdetails.find(cond, function (err, docs) {
        return res.json(docs);
    });
};

