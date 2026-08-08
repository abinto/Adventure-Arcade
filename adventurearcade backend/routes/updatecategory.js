var express = require('express');
var router = express.Router();

var mysql = require('mysql');

var con = mysql.createConnection
({
host: "localhost",
user: "root",
password: "",
database: "adventurearcade" 
});

router.post('/', (req, res, next) => {
    let categoryid = req.body.categoryid;
    let categoryname = req.body.categoryname;
    let strquery = `UPDATE tbl_category SET categoryname='${categoryname}' where categoryid='${categoryid}'`;
    console.log(strquery)
    con.query(strquery, (err, rows) => {
    if (err) throw err;
    res.send({message:'Success'})
    });
    })
    
module.exports = router;
