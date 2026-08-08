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
router.post('/', (req, res, next) => { 
    let parkid=req.body.parkid;
    let date=new Date()
    let month=date.getMonth()+1
        let query = `SELECT * FROM tbl_payment p inner join tbl_booking b on b.bookingid=p.bookingid inner join tbl_package c on c.packageid=b.packageid WHERE c.parkid='${parkid}' and month(p.paymentdate)='${month}'` ; 
     console.log(query)
        con.query(query, (err, rows) => { 
            if (err) throw err; 
            res.send(rows); 
            console.log(rows); 
        }); 
    }); 
    module.exports = router; 