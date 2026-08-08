var express = require('express'); 
var router = express.Router(); 
var mysql = require('mysql'); 
var con = mysql.createConnection({ 
host: "localhost", 
user: "root", 
password: "", 
database: "adventurearcade" 
}); 
 
router.post('/', (req, res, next) => { 
    // let email = req.body.email; 
    // let name = req.body.name; 
    let locationid = req.body.location_id; 
    // let upload_file = req.body.upload_file; 

    // console.log(request_id); 
    let query = `DELETE from tbl_location WHERE locationid = '${locationid}'`; 
    console.log(query); 
con.query(query,(err,rows) => { 
    if (err) throw err; 
res.send({ message: 'Success' }) 
// res.send(rows); 
    }); 

    }); 
    module.exports = router