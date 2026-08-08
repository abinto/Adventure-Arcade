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
    let rideid = req.body.id;
    let query = `SELECT * FROM tbl_ride r inner join tbl_type t on t.typeid=r.typeid where r.rideid ='${rideid}'`;
    console.log(query);
    con.query(query, (err, rows) => {
    if (err) throw err;
    res.send(rows);
    });
    });
/* GET users listing. */

module.exports = router;
