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
let parkid = req.body.parkid;
// console.log(paymentid);
let query = `SELECT * FROM tbl_payment p inner join tbl_booking b on b.bookingid=p.bookingid INNER JOIN tbl_school s on s.loginid=b.schoolid inner join tbl_package a on a.packageid=b.packageid inner join tbl_location l on l.locationid=s.locationid where a.parkid= '${parkid}'`;
console.log(query);
con.query(query,(err,rows) => {
if (err) throw err;
res.send(rows);
});
});
module.exports = router
