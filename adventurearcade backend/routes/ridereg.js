var mysql = require('mysql'); 
var express = require('express'); 
var router = express.Router(); 
var con = mysql.createConnection({ 
host: "localhost", 
user: "root", 
password: "", 
database: "adventurearcade" 
}); 
router.post('/',(req,res,next)=>{ 
    let name = req.body.name; 
    let typeid = req.body.typeid;
    let image = req.body.image; 
    let description = req.body.description;
    let parkid = req.body.parkid;
   
   
 
    //inserting data to login table 
 
   
//inserting data to customer table with loginid from login table 

let strquery1=`INSERT INTO tbl_ride(ridename,typeid,image,description,parkid) 
VALUES(?,?,?,?,?)`; 

console.log(strquery1); 
console.log(strquery1,[name,typeid,image,description,parkid]); 
con.query(strquery1,[name,typeid,image,description,parkid]); 
res.send({ message: 'Success' }) 


}) 


module.exports = router;