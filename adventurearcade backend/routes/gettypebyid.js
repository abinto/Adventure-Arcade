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
let typeid = req.body.typeid;
console.log(typeid);
let query = `SELECT * FROM tbl_ride l inner join tbl_type d on d.typeid=l.typeid where l.typeid='${typeid}'`;
console.log(query);
con.query(query,(err,rows) => {
if (err) throw err;
res.send(rows);
});
});
module.exports = router