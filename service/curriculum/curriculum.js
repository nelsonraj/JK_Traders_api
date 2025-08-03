const mongoose = require('mongoose');
var async = require('async');

const levels = require('../../models/curriculum/levels');
const weeks = require('../../models/curriculum/weeks');
const daywisetheme = require('../../models/curriculum/daywisetheme');
const contentlinks = require('../../models/curriculum/contentlink');
const request = require("request");

exports.getlevelandtheam = function(req, res) {

    let gradeid = req.body.gradeid || null;
    if(gradeid == null)
        return res.json({ "statusCode": 500, "StatusMessage": "Invalid Grade ID" });

        levels.aggregate([
        { $match: {"gradeid" : parseInt(gradeid), "statusflag": "A"} },
        {
            $lookup: {
            from: 'levelwisethemes', localField: '_id', foreignField: 'levelid', as: 'levelwisethemes',
            },
        },
        { $unwind: { path: '$levelwisethemes', preserveNullAndEmptyArrays: true } },
        { $match: {"levelwisethemes.gradeid" : 1} },

        { $project: {
            "value": "$value",
            "valuecode": "$valuecode",
            "levelwisethemes": "$levelwisethemes.theme"
        }}

        ]).exec((lerr, leveldocs) => {
        if (!lerr && leveldocs && leveldocs.length)
        res.json({ "statusCode": 200, leveldocs });
        else if (!leveldocs || !leveldocs.length || lerr)
            res.json({ "statusCode": 500, "StatusMessage": "Record Not Found" });
        });
}

exports.getweekandtheme = function(req, res) { 
    let gradeid = req.body.gradeid || null;
    let levelcode = req.body.levelcode || null;
    
    if(!gradeid || !levelcode)
        return res.json({ "statusCode": 500, "StatusMessage": "Invalid ID" });

        weeks.aggregate([
            { $match: {"gradeid" : parseInt(gradeid), "statusflag": "A", "levelcode": levelcode } },
            {
              $lookup: {
                from: 'weekwisethemes', localField: '_id', foreignField: 'weekid', as: 'weekwisethemes',
              },
            },
            { $unwind: { path: '$weekwisethemes', preserveNullAndEmptyArrays: true } },
            { $match: {"weekwisethemes.gradeid" : 1} },

            { $project: {
                "value": "$value",
                "valuecode": "$valuecode",
                "weekwisethemes": "$weekwisethemes.theme"
            }}

          ]).exec((werr, weekdocs) => {
            if (!werr && weekdocs && weekdocs.length)
            res.json({ "statusCode": 200, weekdocs });
            else if (!weekdocs || !weekdocs.length || werr)
            res.json({ "statusCode": 500, "StatusMessage": "Record Not Found" });
        });
}

exports.getdayandtheme = function(req, res) { 
    let gradeid = req.body.gradeid || null;
    let levelcode = req.body.levelcode || null;
    let weekcode = req.body.weekcode || null;
    
    if(!gradeid || !levelcode || !weekcode)
        return res.json({ "statusCode": 500, "StatusMessage": "Invalid ID" });

    daywisetheme.aggregate([
        { $match: {"gradeid" : parseInt(gradeid), "levelcode": levelcode, "weekcode": weekcode, "statusflag": "A" } },
        { $project: {
            "theme": "$theme",
            "value": "$value",
            "valuecode": "$valuecode"
        }}

        ]).exec((err, daydocs) => {
        if (!err && daydocs && daydocs.length)
            res.json({ "statusCode": 200, daydocs });
        else if (!daydocs || !daydocs.length || err)
            res.json({ "statusCode": 500, "StatusMessage": "Record Not Found" });

        });
}

exports.getContentLink = function(req, res) {
    let levelid = req.body.levelid || null;
    let weekid = req.body.weekid || null;
    let dayid = req.body.dayid || null;
    let gradeid = req.body.gradeid || null;

    if (!levelid || !weekid || !dayid || !gradeid)
        return res.json({ "statusCode": 500, "StatusMessage": "Please Send Valid Input" });

    let matchcondition = {"statusflag": "A"};
    matchcondition.levelid = levelid;
    matchcondition.weekid = weekid;
    matchcondition.dayid = dayid;
    matchcondition.gradeid = parseInt(gradeid);

    contentlinks.aggregate([
        { $match: matchcondition },
        {
            $lookup: {
              from: 'activitys', localField: 'activityid', foreignField: '_id', as: 'activitys',
            },
        },
        { $unwind: { path: '$activitys', preserveNullAndEmptyArrays: true } },
        { $project: {
            "links": "$links",
            "activitys": "$activitys.activityname",
            "filetype": "$filetype",
            "videoid": "$videoid",
        }
    }
      ]).exec((err, response) => {
        if (err)
                res.json({ "statusCode": 500, "StatusMessage": err });

        else if (!response || !response.length)
            res.json({ "statusCode": 500, "StatusMessage": "Record Not Found" });
        else {
            async.eachSeries(response, (data, callback) => {

                if (!data.videoid)
                     return callback();

                generateVideoOtp(data.videoid, function(err, resdata) {
                    if (!err) 
                        data.videodetails = resdata;
                    callback();
                })
            }, () => {
                res.json({ "statusCode": 200, "Response": response });
            });
        }

      });
}

function generateVideoOtp(videoId, callback) {
    var options = {
        method: "POST",
        url: "https://dev.vdocipher.com/api/videos/"+videoId+"/otp",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Authorization: "Apisecret Q2RDA7LJyL9J2ON9knOt2jGTDCDaDo0XWf3Ep7g5dvfyuIYOmhkFEGuXi7xLaAih",
        },
        body: { ttl: 300 },
        json: true,
      };
      
      request(options, function (error, response, body) {
        if (error) 
            callback(error);
        else
            callback(null, body);
      });
}
