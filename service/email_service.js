var nodemailer = require('nodemailer');

exports.mailer = function(toEmail, subject, body, callback) {
    var transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    requireTLS: true,
    service: 'gmail',
    auth: {
      user: 'nelsonraj312@gmail.com',
      pass: '9566247974'
    }
  });
  
  var mailOptions = { from: 'nelsonraj312@gmail.com', to: toEmail, subject: subject, text: body };
  
  transporter.sendMail(mailOptions, function(error, info){
    if (error) 
        callback(error);
    else 
        callback(null, true);
  });
}

