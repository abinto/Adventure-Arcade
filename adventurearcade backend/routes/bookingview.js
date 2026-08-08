var express = require('express'); 
var router = express.Router(); 
var mysql = require('mysql'); 
var con = mysql.createConnection({ 
   host: "localhost", 
   user: "root", 
   password: "", 
   database: "adventurearcade" 
}); 
router.get('/', (req, res, next) => { 
    let query = `SELECT count(b.bookingid)as count, r.parkname FROM tbl_booking b INNER JOIN tbl_package p on p.packageid=b.packageid INNER JOIN tbl_park r on r.loginid=p.parkid  GROUP BY p.parkid` ; 
 
    con.query(query, (err, rows) => { 
        if (err) throw err; 
        res.send(rows); 
        console.log(rows); 
    }); 
}); 
module.exports = router; 