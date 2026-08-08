var express = require('express');
var router = express.Router();
var mysql = require('mysql');
var con = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "adventurearcade"
});
/* GET users listing. */
router.post('/', function (req, res, next) {
    let requireddate = req.body.requireddate;
    let packageid = req.body.packageid;
    let noofperson = req.body.noofperson;
    let schoolid = req.body.schoolid;
    let amount = req.body.amount;
    let bookingdate = new Date();


    let strquery = `INSERT INTO tbl_booking (requireddate,packageid,noofperson,schoolid,totalamount,bookingdate) VALUES(?,?,?,?,?,?);`;
    con.query(strquery, [requireddate, packageid, noofperson, schoolid, amount, bookingdate], (err,rows)=>{
        let bookingid=rows.insertId;
    res.send({ message: 'Success',bookingid })

    })

});
module.exports = router;