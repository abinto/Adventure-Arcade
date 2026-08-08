var express = require('express');
var router = express.Router();
var mysql = require('mysql');
var con = mysql.createConnection({
host: "localhost",
user: "root",
password: "",
database: "adventurearcade"
});
router.post('/', (req, res, next) => {
let schoolid = req.body.schoolid;
// console.log(paymentid);
let query = `SELECT * FROM  tbl_booking b  inner join tbl_package a on a.packageid=b.packageid INNER JOIN tbl_park s on s.loginid=a.parkid inner join tbl_location l on l.locationid=s.locationid where b.schoolid= '${schoolid}'`;
console.log(query);
con.query(query,(err,rows) => {
if (err) throw err;
res.send(rows);
});
});
module.exports = router
