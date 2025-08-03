const mongoose = require('mongoose');

const customers = require('../../models/addcustomerdetails/customer');

exports.getcusomerdetails = (req, res) => {

    customers.find({}, function(err, users) {
        if (!err)
            return res.json({ "statusCode": 200, "details": users });
        else
            return res.json({ "statusCode": 500, "StatusMessage": "Record Not Found" });
    });

}
