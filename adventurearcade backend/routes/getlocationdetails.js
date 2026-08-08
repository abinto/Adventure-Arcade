var express = require('express');
var router = express.Router();
var mysql=require('mysql');
var con=mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"",
    database:"adventurearcade"
})

router.post('/', (req, res, next) => {
    let locationid = req.body.id;
    let query = `SELECT * FROM tbl_location l inner join tbl_district d on d.districtid=l.districtid where l.locationid ='${locationid}'`;
    console.log(query);
    con.query(query, (err, rows) => {
    if (err) throw err;
    res.send(rows);
    });
    });
/* GET users listing. */

module.exports = router;
