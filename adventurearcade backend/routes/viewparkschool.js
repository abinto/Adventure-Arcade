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
let categoryid = req.body.categoryid;
console.log(categoryid);
let query = `SELECT * FROM tbl_park p inner join tbl_login l on l.loginid=p.loginid inner join tbl_location z on z.locationid=p.locationid where p.categoryid='${categoryid}' and l.status='Active'`;
console.log(query);
con.query(query,(err,rows) => {
if (err) throw err;
res.send(rows);
});
});
module.exports = router
