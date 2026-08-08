var express = require('express');
 var router = express.Router();
 var mysql = require('mysql');
 var con = mysql.createConnection({
 host: "localhost",
 user: "root",
 password: "",
 database: "adventurearcade"
 });
 router.get('/', (req, res, next) => {
 let query = `SELECT * FROM tbl_park s inner join tbl_login l on l.loginid=s.loginid where l.status='requested'`;
 console.log(query);
 con.query(query,(err,rows) => {
 if (err) throw err;
 res.send(rows);
 });
 });
 module.exports = router