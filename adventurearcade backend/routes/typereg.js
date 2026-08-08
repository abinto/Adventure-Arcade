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
router.post('/',function (req, res, next){ 
let typename = req.body.typename; 
 
let query = `SELECT * FROM tbl_type where 
typename='${typename}'`; 
con.query(query, (err, rows) => { 
if (err) throw err; 
if (rows == "") { 
let strquery = `INSERT INTO tbl_type (typename) 
VALUES(?);`; 
con.query(strquery, [typename]) 
res.send({ message: 'Success' }) 
} 
 
else { 
res.send({ message: 'Failed' }) 
} 
// console.log("1 record inserted"); 
}); 
}); 
module.exports = router;