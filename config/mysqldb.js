var mysql = require('mysql');

var mysqldb = mysql.createPool({
        host     : '65.1.181.49',
        user     : 'kkel_kg',
        password : 'kgserver@123',
        database : 'kkelp_users',
    });


exports = module.exports = mysqldb;