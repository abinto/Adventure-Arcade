var express = require('express'); 
var router = express.Router(); 
var mysql=require('mysql'); 
var con=mysql.createConnection({ 
host:"localhost", 
user:"root", 
password:"", 
database:"adventurearcade" 
}); 
/* GET users listing. */ 
router.post('/', function(req, res, next) { 
    let startdate=req.body.startdate; 
    let enddate=req.body.enddate; 
     
    let qry=`SELECT count(p.parkid) as count,r.parkname FROM tbl_booking b inner join tbl_package p on p.packageid=b.packageid inner join tbl_park r on r.loginid=p.parkid where b.requireddate>='${startdate}' and b.requireddate<='${enddate}' GROUP BY p.parkid`; 
    console.log(qry) 
    con.query(qry,(err,row)=>{ 
        if (err) throw err; 
res.send(row); 
    }); 
 
}); 
 
module.exports = router; 