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
    let rideid = req.body.rideid;
    let ridename = req.body.name;
    let image = req.body.image;
    let description = req.body.description;
    let strquery = `UPDATE tbl_ride SET ridename='${ridename}',image='${image}',description='${description}' where rideid='${rideid}'`;
    console.log(strquery)
    con.query(strquery, (err, rows) => {
    if (err) throw err;
    res.send({message:'Success'})
    });
    })
    
module.exports = router;
