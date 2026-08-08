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
    let typeid = req.body.typeid;
    let typename = req.body.typename;
    let strquery = `UPDATE tbl_type SET typename='${typename}' where typeid='${typeid}'`;
    console.log(strquery)
    con.query(strquery, (err, rows) => {
    if (err) throw err;
    res.send({message:'Success'})
    });
    })
    
module.exports = router;
