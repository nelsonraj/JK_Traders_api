
const mongoose = require('mongoose');
const userSchema = require('../models/login_service');
const jwt = require("jsonwebtoken");
const crypto = require ("crypto");
const commonmodel = require('./commonmodel');

exports.login = async (req, res) => {

    try {
        let resss = await commonmodel.Dencription(req.body.data);
        res.send({ "statusCode": 200, "details": resss });
        console.log(req.body.data);
        return;

        const { email, password } = req.body;
        const user = await userSchema.findOne({ email });
        
        
        // if (user && (await bcrypt.compare(password, user.password))) {
        // Create token
        const token = jwt.sign(
            { user_id: user._id, email },
            process.env.TOKEN_KEY,
            // {
            //     expiresIn: "2h",
            // }
        );

        // save user token
        user.token = token;

        // user
        let update = {};
        update.token = token;

        await userSchema.updateOne({_id: user._id }, update);
        // commonmodel.Encription(user);
        res.send({ "statusCode": 200, "details": await commonmodel.Encription(user) });
        // }
        res.status(400).send("Invalid Credentials");
    } catch (err) {
        console.log(err);
    }

};
