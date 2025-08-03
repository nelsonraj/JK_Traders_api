const mongoose = require('mongoose');
const moment = require('moment')
const orderitem = require('../../models/orderitemdetails');
const itemdetails = require('../../models/itemdetails');
const products = require('../../models/products');
const purchaseitems = require('../../models/purchaseitems');
const custpaydetails = require('../../models/cutomerpaymentdetails');
const debittrxn = require('../../models/debittransaction');


// exports.addtodayorder = async (req, res) => {
//     let input = req.body;
//     let cond = {};
//     let prodinput = {};

//     input.paymentflag = false;

//     if (input.balanceamount > 0)
//         input.paymentflag = true;

//     input.orderdate = input.orderdate ? moment(input.orderdate).format("'YYYY-MM-DD'") : moment().format("'YYYY-MM-DD'");
//     input.createddate = moment().format("'YYYY-MM-DD'");

//     cond.valuecode = input.orderitem;
//     cond.activeflag = 'Y';
//     await products.find(cond, function (err, docs) {
//         console.log(docs);
//         if (docs && docs.length) {
//             prodinput = docs[0];
//             let pamt = null;
//             if (prodinput.itemcode == 'CMT') {
//                 pamt = (prodinput.saleprice - prodinput.purchaseprice) * input.orderqty;
//                 input.profitamount = pamt;
//             } else {
//                 pamt = input.orderamount - (prodinput.purchaseprice * input.orderqty);
//                 input.profitamount = pamt;
//             }
//         }
//     });
//     // console.log(input);

//     // return;
//     let sorderitem = new orderitem(input);

//     sorderitem.save(async function (err, book) {
//         if (err) return res.json({ "statusCode": 500, "StatusMessage": "Error" });

//         if (prodinput.itemcode != 'CMT') {
//             let pinput = {};
//             pinput.itemname = input.orderitem;
//             pinput.price = input.orderqty * prodinput.purchaseprice;
//             pinput.purchasefrom = prodinput.purchasefrom;
//             pinput.qty = input.orderqty;
//             pinput.measure = input.ordermeasure;
//             pinput.itemstatus = 'N';
//             pinput.activeflag = 'Y';
//             pinput.orderdate = moment().format("'YYYY-MM-DD'");
//             pinput.createddate = moment().format("'YYYY-MM-DD'");


//             let porderitem = new purchaseitems(pinput);
//             porderitem.save(function (err1, book1) {
//                 if (err1)
//                     return res.json({ "statusCode": 500, "StatusMessage": "Error" });
//                 return res.json({ "statusCode": 200, "StatusMessage": "sucessfully saved" });
//             })
//         } else if (prodinput.itemcode == 'CMT') {
//             //-----------------------UPDATE AVAILABLE QTY ------------------------------
//             var conditions = { _id: prodinput._id };
//             let update = {};
//             update.avlqty = prodinput.avlqty - input.orderqty;

//             products.updateOne(conditions, update).then(async updatedRows => {
//                 return res.json({ "statusCode": 200, "StatusMessage": "sucessfully saved" });
//             }).catch(err => {
//                 return res.json({ "statusCode": 500, "StatusMessage": "Error" });
//             })
//         }

//     });

// }

exports.addtodayorder = async (req, res) => {
    let inputbody = req.body;
    let orderitemarr = inputbody.orderitemarr;
    let inputs;
    let prodinput = {};

    inputs = await inputbody.orderitemarr.filter(async item => {
        item.customername = inputbody.customername;
        let odate = new Date(inputbody.orderdate);
        odate.setDate(odate.getDate() + 1);

        item.orderdate = odate;
        if (item.balanceamount > 0)
            item.paymentflag = true;
        else
            item.paymentflag = false;

        // item.orderdate = item.orderdate ? moment(item.orderdate).format("'YYYY-MM-DD'") : moment().format("'YYYY-MM-DD'");
        item.createddate = moment().format("'YYYY-MM-DD'");

        return item;
    })


    orderitem.insertMany(inputs).then(async updatedRows => {
        let sandarr = ['MSND', 'PSND', 'RSND', 'JSND', 'CHSND'];
        if (orderitemarr && orderitemarr.length) {
           
            for (let i = 0; i < orderitemarr.length; i++) {
                if (sandarr.indexOf(orderitemarr[i].orderitem) > -1 && orderitemarr[i].orderqty >= 28) {
                    let pinput = {};
                    pinput.itemname = orderitemarr[i].orderitem;
                    pinput.price = await getProductsbyname(orderitemarr[i]);
                    pinput.purchasefrom = 'ARS';
                    pinput.qty = orderitemarr[i].orderqty;
                    pinput.measure = orderitemarr[i].ordermeasure;
                    pinput.itemstatus = 'N';
                    pinput.activeflag = 'Y';
                    pinput.orderdate = moment().format("'YYYY-MM-DD'");
                    pinput.createddate = moment().format("'YYYY-MM-DD'");

                    let porderitem = new purchaseitems(pinput);

                    

                    porderitem.save(function (err1, book1) {
                        console.log(err1);
                        if (err1)
                            return res.json({ "statusCode": 500, "StatusMessage": "Error" });
                        return res.json({ "statusCode": 200, "StatusMessage": "sucessfully saved" });
                    })
                } else {
                    return res.json({ "statusCode": 200, "StatusMessage": "sucessfully saved" });
                }
            }
        }
        // return res.json({ "statusCode": 200, "StatusMessage": "sucessfully saved" });
    }).catch(err => {
        return res.json({ "statusCode": 500, "StatusMessage": "Error" });
    })


    return;
    sorderitem.save(async function (err, book) {
        return res.json({ "statusCode": 200, "StatusMessage": "sucessfully saved" });
        if (err) return res.json({ "statusCode": 500, "StatusMessage": "Error" });

        if (prodinput.itemcode != 'CMT') {
            let pinput = {};
            pinput.itemname = input.orderitem;
            pinput.price = input.orderqty * prodinput.purchaseprice;
            pinput.purchasefrom = prodinput.purchasefrom;
            pinput.qty = input.orderqty;
            pinput.measure = input.ordermeasure;
            pinput.itemstatus = 'N';
            pinput.activeflag = 'Y';
            pinput.orderdate = moment().format("'YYYY-MM-DD'");
            pinput.createddate = moment().format("'YYYY-MM-DD'");


            let porderitem = new purchaseitems(pinput);
            porderitem.save(function (err1, book1) {
                if (err1)
                    return res.json({ "statusCode": 500, "StatusMessage": "Error" });
                return res.json({ "statusCode": 200, "StatusMessage": "sucessfully saved" });
            })
        } else if (prodinput.itemcode == 'CMT') {
            //-----------------------UPDATE AVAILABLE QTY ------------------------------
            var conditions = { _id: prodinput._id };
            let update = {};
            update.avlqty = prodinput.avlqty - input.orderqty;

            products.updateOne(conditions, update).then(async updatedRows => {
                return res.json({ "statusCode": 200, "StatusMessage": "sucessfully saved" });
            }).catch(err => {
                return res.json({ "statusCode": 500, "StatusMessage": "Error" });
            })
        }

    });

}

exports.updatetodayorder = (req, res) => {
    let reqval = req.body;
    var conditions = { _id: reqval._id };
    let update = {};
    update.orderqty = reqval.orderqty || '';
    update.orderamount = reqval.orderamount || '';
    update.ordermeasure = reqval.ordermeasure || '';
    update.orderitem = reqval.orderitem || '';
    update.customername = reqval.customername || '';
    update.paidamount = reqval.paidamount || '';
    update.balanceamount = reqval.balanceamount || '';
    update.orderdate = moment(reqval.orderdate).format('YYYY-MM-DD[T18:30:00.000Z]'); //nelson

    // update.orderdate1 = moment(reqval.orderdate).add(1, "days");
    update.comments = reqval.comments;
    update.modifieddate = moment().format('YYYY-MM-DD');
    update.paymentflag = false;

    if (update.balanceamount > 0)
        update.paymentflag = true;

    // return;

    orderitem.updateOne(conditions, update).then(updatedRows => {
        return res.json({ "statusCode": 200, "StatusMessage": "sucessfully saved" });
    }).catch(err => {
        return res.json({ "statusCode": 500, "StatusMessage": "Error" });

    })

}

exports.updatebalanceamount = (req, res) => {
    let reqval = req.body;

    for (let i = 0; i < reqval.arrval.length; i++) {
        let conditions = { _id: reqval.arrval[i].id };
        let update = {};
        update.balanceamount = reqval.arrval[i].balanceamount || 0;
        update.paidamount = reqval.arrval[i].paidamount || 0;
        update.modifieddate = moment().format('YYYY-MM-DD');
        update.paymentflag = false;
        if (reqval.arrval[i].balanceamount > 0)
            update.paymentflag = true;

        orderitem.updateOne(conditions, update).then(updatedRows => {
            let input = {};
            input.orderitemid = reqval.arrval[i].id
            input.balanceamount = reqval.arrval[i].balanceamount || 0;
            input.payamount = reqval.arrval[i].payamount || 0;
            input.createddate = moment().format('YYYY-MM-DD');
            let custpaydetails1 = new custpaydetails(input);
            custpaydetails1.save(function (err, book) {
                if (err) return res.json({ "statusCode": 500, "StatusMessage": "Error" });;
                // return res.json({ "statusCode": 200, "StatusMessage": "sucessfully saved" });
            });
        }).catch(err => {
            return res.json({ "statusCode": 500, "StatusMessage": "Error" });

        })

    }

    return res.json({ "statusCode": 200, "StatusMessage": "sucessfully saved" });

}

exports.getorderitems = async (req, res) => {
    let cond = {};
    if (!req.body.listallorder) {
        let ccgetdate = new Date(moment().format('YYYY-MM-DD[T18:30:00.000Z]'));
        cond.orderdate = ccgetdate
    }

    if (req.body.paymentflag)
        cond.paymentflag = req.body.paymentflag;
    if (req.body.startdate && req.body.enddate) {
        let sdate = new Date(moment(req.body.startdate).format('YYYY-MM-DD[T00:00:00.000Z]'));
        let edate = new Date(req.body.enddate);
        // sdate.setDate(sdate.getDate() + 1);
        edate.setDate(edate.getDate() + 1);

        cond.orderdate = { $gte: sdate, $lte: edate }

    }


    await orderitem.aggregate([
        { "$match": cond },
        {
            $lookup:
            {
                from: "products",
                localField: "orderitem",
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
                customername: 1,
                orderitem: "$name.name",
                orderqty: 1,
                ordermeasure: 1,
                paidamount: 1,
                balanceamount: 1,
                paymentflag: 1,
                profitamount: 1,
                orderamount: 1,
                comments: 1
            }
        },
        {
            "$group": {
                "_id": "$_id",
                "orderdate": { $first: "$orderdate" },
                "customername": { $first: "$customername" },
                "orderitem": { $first: "$orderitem" },
                "orderqty": { $first: "$orderqty" },
                "ordermeasure": { $first: "$ordermeasure" },
                "paidamount": { $first: "$paidamount" },
                "balanceamount": { $first: "$balanceamount" },
                "paymentflag": { $first: "$paymentflag" },
                "profitamount": { $first: "$profitamount" },
                "orderamount": { $first: "$orderamount" },
                "comments": { $first: "$comments" },

            }
        },
        { $sort: { orderdate: 1 } },
    ]).exec((err, docs) => {
        if (err) throw err;

        docs.filter((item) => {
            item.orderdate = moment(item.orderdate);
            item.displayorderdate = moment(item.orderdate).subtract(1, "days").format("dddd, MMM Do YYYY");
        })

        return res.send(docs);
    })

}



exports.updateorderitem = (req, res) => {
    let reqval = req.body;
    var conditions = { _id: reqval.id };
    let update = {};
    update.balanceamount = reqval.balanceamount || 0;
    update.paidamount = reqval.paidamount || 0;
    update.paymentflag = reqval.paymentflag
    update.modifieddate = moment().format('YYYY-MM-DD');

    orderitem.updateOne(conditions, update).then(updatedRows => {
        return res.json({ "statusCode": 200, "StatusMessage": "sucessfully saved" });
    }).catch(err => {

        return res.json({ "statusCode": 500, "StatusMessage": "Error" });

    })
}


exports.getpurchaseorder = async (req, res) => {
    let cond = {};
    // purchaseitems.find(cond, function (err, docs) {
    //     console.log(docs);
    //     return res.json(docs);
    // });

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
                price: 1,
                paymentflag: 1,
            }
        },
        {
            "$group": {
                "_id": "$_id",
                "orderdate": { $first: "$orderdate" },
                "purchasefrom": { $first: "$purchasefrom" },
                "purchaseitems": { $first: "$orderitem" },
                "purchaseqty": { $first: "$qty" },
                "purchasemeasure": { $first: "$measure" },
                "purchaseamount": { $first: "$price" },
                "paymentflag": { $first: "$paymentflag" },
            }
        },
        { $sort: { orderdate: 1 } },
    ]).exec((err, docs) => {
        if (err) throw err;
        console.log(docs);
        docs.filter((item) => {
            item.orderdate = moment(item.orderdate);
            item.displayorderdate = moment(item.orderdate).subtract(1, "days").format("dddd, MMM Do YYYY");
        })

        return res.send(docs);
    })


}

exports.updatepurchaseorder = (req, res) => {
    let reqval = req.body;

    orderitem.findOne({ _id: reqval._id }, function (err, docs) {
        if (err) {
        }
        else {
            docs.purchasefrom = reqval.purchasefrom;
            docs.purchaseitems = reqval.purchaseitems;
            docs.purchasemeasure = reqval.purchasemeasure;
            docs.purchaseqty = reqval.purchaseqty;
            docs.purchaseamount = reqval.purchaseamount;
            docs.profitamount = docs.orderamount - reqval.purchaseamount;
            orderitem.updateOne({ _id: docs._id }, docs).then(updatedRows => {
                let input = {};
                input.purchasefrom = reqval.purchasefrom;
                input.purchaseitems = reqval.purchaseitems;
                input.purchasemeasure = reqval.purchasemeasure;
                input.purchaseqty = reqval.purchaseqty;
                input.purchaseamount = reqval.purchaseamount;
                input.orderdate = moment().format('YYYY-MM-DD');
                let sorderitem = new itemdetails(input);
                sorderitem.save(function (err, book) {
                    if (err) return res.json({ "statusCode": 500, "StatusMessage": "Error" });;
                    return res.json({ "statusCode": 200, "StatusMessage": "sucessfully saved" });
                });

            }).catch(err => {
                return res.json({ "statusCode": 500, "StatusMessage": "Error" });

            })

        }
    });
}

exports.getlistorderitems = (req, res) => {

    let matchcond = {};
    // matchcond.paymentflag = true;
    matchcond.orderdate = moment().format("'YYYY-MM-DD'");

    orderitem.aggregate([
        // { "$match": {'orderdate': moment().format("'YYYY-MM-DD'")} },
        {
            $project: {
                _id: 1,
                customername: 1,
                orderitem: 1,
                orderqty: 1,
                ordermeasure: 1,
                orderamount: 1,
                paidamount: 1,
                balanceamount: 1,
                orderdate: 1,
                createddate: 1,
            }
        },
        {
            "$group": {
                "_id": "$customername",
                "totalorderamount": { "$sum": "$orderamount" },
                "totalbalanceamount": { "$sum": "$balanceamount" },
                "totalpaidamount": { "$sum": "$paidamount" },
                items: {
                    $push: {
                        id: "$_id",
                        orderitem: "$orderitem",
                        orderqty: "$orderqty",
                        ordermeasure: "$ordermeasure",
                        orderamount: "$orderamount",
                        balanceamount: "$balanceamount",
                        orderdate: "$orderdate",
                        listorder: true,
                    }
                }
            }
        }
    ]).exec((err, docs) => {
        if (err) throw err;
        return res.json(docs);
    })

}


exports.getvieworderitems = (req, res) => {

    let matchcond = {};
    matchcond.paymentflag = true;

    orderitem.aggregate([
        { "$match": matchcond },
        {
            $lookup:
            {
                from: "custpaydetails",
                localField: "_id",
                foreignField: "orderitemid",
                as: "cpdet"
            },
        },
        {
            $project: {
                _id: 1,
                customername: 1,
                orderitem: 1,
                orderqty: 1,
                ordermeasure: 1,
                orderamount: 1,
                paidamount: 1,
                balanceamount: 1,
                cpdet: '$cpdet',
                orderdate: 1,
                createddate: 1,
            }
        },
        {
            "$group": {
                "_id": "$customername",
                "totalorderamount": { "$sum": "$orderamount" },
                "totalbalanceamount": { "$sum": "$balanceamount" },
                "totalpaidamount": { "$sum": "$paidamount" },
                "itemslist": { "$first": "$cpdet" },
                items: {
                    $push: {
                        id: "$_id",
                        orderitem: "$orderitem",
                        orderqty: "$orderqty",
                        ordermeasure: "$ordermeasure",
                        orderamount: "$orderamount",
                        balanceamount: "$balanceamount",
                        orderdate: "$orderdate",
                        paidamount: "$paidamount",
                    }
                }
            }
        }
    ]).exec((err, docs) => {
        if (err) throw err;
        return res.json(docs);
    })

}

exports.removepurchaseorder = (req, res) => {
    let cond = {};
    cond._id = req.body._id;
    orderitem.remove(cond, function (err, docs) {
        return res.json(docs);
    });

}

exports.getSalesProfit = (req, res) => {

    let matchcond = {};
    matchcond.orderdate = { '$gt': new Date('2022-12-01') };

    // matchcond.orderdate = new Date();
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
                createddate: 1,
            }
        },

        {
            "$group": {
                // "_id": {$week: '$orderdate'},
                "_id": "$orderdate",
                "totalorderamount": { "$sum": "$orderamount" },
                "totalpaidamount": { "$sum": "$paidamount" },
                "totalbalanceamount": { "$sum": "$balanceamount" },
                "totalprofitamount": { "$sum": "$profitamount" },


                // items: {
                //     $push: {
                //         id: "$_id",
                //         orderitem: "$orderitem",
                //         orderqty: "$orderqty",
                //         ordermeasure: "$ordermeasure",
                //         orderamount: "$orderamount",
                //         balanceamount: "$balanceamount",
                //         orderdate: "$orderdate",
                //         paidamount: "$paidamount",
                //     }
                // }
            }
        },
        { $sort: { _id: 1 } },

    ]).exec((err, docs) => {
        if (err) throw err;

        docs.filter((item) => {
            item._id = moment(item._id).subtract(1, "days").format("MMM Do YYYY");
        })

        let matchcond1 = {};
        matchcond1.orderdate = { '$gt': new Date('2022-12-01') };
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
                    // "_id": {$week: '$orderdate'},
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

async function getProductsbyname(input) {
    return new Promise(async function (resolve, reject) {
        let cond = {};
        cond.valuecode = input.orderitem;
        cond.activeflag = 'Y';

        console.log(cond);
        await products.find(cond, function (err, docs) {
            if (docs && docs.length) {
                prodinput = docs[0];
                let prchaseprice = 0;
                prchaseprice = prodinput.purchaseprice * input.orderqty;

                

                return resolve(prchaseprice);

                // if (prodinput.itemcode == 'CMT') {
                //     pamt = (prodinput.saleprice - prodinput.purchaseprice) * input.orderqty;
                //     input.profitamount = pamt;
                // } else {
                //     pamt = input.orderamount - (prodinput.purchaseprice * input.orderqty);
                //     input.profitamount = pamt;
                // }
            }
        });
    });
}




