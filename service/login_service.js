var mailerservice = require('./email_service');
var mysqlcon = require('../config/mysqldb');
var md5 = require('md5');

exports.getLoginDetails = function(req, res) {

  if (!req.body.email || !req.body.password)
    return res.json({ "statusCode": 400, "error": "Please Enter Username or Password"});

  let email = req.body.email;
  let password = req.body.password;

  let userQuery = "SELECT ur.id as userid,ur.name,ucm.role_id,ucm.syllabus_id,ucm.school_id,ucm.grade_id,ucm.section_id from user ur join user_curriculum ucm ON ur.id=ucm.user_id where email= '" + email + "'" + "and password='" + md5(password) + "'";

  mysqlcon.getConnection(function (err, connection) {
    connection.query(userQuery, function (err, result) {
      if (err || !result || result.length == 0) 
        res.json({ "statusCode": 500, "error": "Invalid Username or Password"});
      else
        res.json({ "statusCode": 200, "userDetails": result });

        connection.release();
    });
  });

};

exports.updateForgotPassword = async function(req, res) {
  // const email = 'nelson.j@karkakasadara.in';
  const email = req.body.email

  var userDetails = await myscon.query("select id, email from user where email='" + email +"'");
  if (!userDetails) 
    return res.json({ "statusCode": 400, "errorStatus": 'Invalid EmailId'});
  
  const newpwd = generatePassword();
  const subject = 'Reset Password';
  const body = 'kindly check in using the below generated new password : ' + newpwd;

  

  mailerservice.mailer(email, subject, body, function(err, res) {
    if (res) {
      //update query
      var query = "UPDATE user SET password = '" + md5(newpwd) + "' WHERE email ='"+ email +"'";
      myscon.query(query, function (err, result) {
        if (err) 
          res.json({ "statusCode": 400, "error": err});
        else
          res.json({ "statusCode": 200, "status": "Pasword updated" })
      });
    }
  })
};

function generatePassword() {
  var length = 8,
      charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789",
      retVal = "";
  for (var i = 0, n = charset.length; i < length; ++i) {
      retVal += charset.charAt(Math.floor(Math.random() * n));
  }
  return retVal;
}