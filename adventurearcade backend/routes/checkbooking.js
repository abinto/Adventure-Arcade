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
let date = req.body.date;

console.log(parkid);
let query = `SELECT sum(b.noofperson) as bcount FROM tbl_booking b inner join tbl_package p on p.packageid=b.packageid  where p.parkid='${parkid}' and b.requireddate='${date}'`;
console.log(query);
con.query(query,(err,rows) => {
if (err) throw err;
res.send(rows);
});
});
module.exports = router