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
// console.log(packageid);
let query = `SELECT * FROM tbl_package p INNER JOIN tbl_park l ON l.loginid = p.parkid WHERE p.parkid = '${parkid}'`;
console.log(query);
con.query(query,(err,rows) => {
if (err) throw err;
res.send(rows);
});
});
module.exports = router
