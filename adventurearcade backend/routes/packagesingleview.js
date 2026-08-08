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
let packageid = req.body.packageid;
// console.log(packageid);
let query = `SELECT * FROM tbl_package p inner join tbl_park r on r.loginid=p.parkid WHERE p.packageid = '${packageid}'`;
console.log(query);
con.query(query,(err,rows) => {
if (err) throw err;
res.send(rows);
});
});
module.exports = router
