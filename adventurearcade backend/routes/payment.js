module.exports = router;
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
    let amount = req.body.amount;
    let bookingid = req.body.bookingid;
    let date =new Date();
   
            let strquery = `INSERT INTO tbl_payment (payamount,bookingid,paymentdate,status) VALUES(?,?,?,?)`;
            con.query(strquery, [amount, bookingid, date,'paid'])

            res.send({ message: 'Success' })
       
        // console.log("1 record inserted");
   
});
module.exports = router;