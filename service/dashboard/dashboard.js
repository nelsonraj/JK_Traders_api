const mongoose = require('mongoose');
const moment = require('moment')
const products = require('../../models/products');
const purchaseitems = require('../../models/purchaseitems');
const debittrxn = require('../../models/debittransaction');
const orderitem = require('../../models/orderitemdetails');


exports.getProfitbymonth = (req, res) => {

    let matchcond = {};
    matchcond.orderdate = { '$gte': new Date('2022-08-31') };

    // matchcond.orderdate = {
    //     '$gte': new Date('2022-09-30T18:30:00.000Z'),
    //     '$lte': new Date('2022-10-30T18:30:00.000Z')
    //   }

    orderitem.aggregate([
        { "$match": matchcond },

        {
            $project: {
                _id: 1,
                profitamount: 1,
                orderamount: 1,
                paidamount: 1,
                balanceamount: 1,
                orderdate: 1,
                // expectedDeliveryDate: {
                //     "$dateAdd":
                //        {
                //           startDate: "$orderdate",
                //           unit: "day",
                //           amount: 1
                //        }
                //  },
                createddate: 1,
            }
        },

        {
            "$group": {
                // "_id": { $month: '$orderdate' },
                "_id": "$orderdate",
                "totalorderamount": { "$sum": "$orderamount" },
                "totalpaidamount": { "$sum": "$paidamount" },
                "totalbalanceamount": { "$sum": "$balanceamount" },
                "totalprofitamount": { "$sum": "$profitamount" },
            }
        },
        { $sort: { _id: 1 } },

    ]).exec((err, docs) => {
        if (err) throw err;

        return res.json({ "statusCode": 200, "details": docs});
        console.log(docs);

        let matchcond1 = {};
        matchcond1.orderdate = { '$gt': new Date('2022-10-31') };
        matchcond1.activeflag = "Y";
        // matchcond.orderdate = new Date();
        debittrxn.aggregate([
            { "$match": matchcond1 },

            {
                $project: {
                    _id: 1,
                    amount: 1,
                }
            },

            {
                "$group": {
                    "_id": "$orderdate",
                    "totaldebitamount": { "$sum": "$amount" },
                }
            },
            { $sort: { _id: 1 } },

        ]).exec((err, docs1) => {
            if (err) throw err;
            return res.json({ "statusCode": 200, "details": docs, "debitdetails": docs1.length ? docs1 : [{ _id: null, totaldebitamount: 0 }] });
        })
    })

}

