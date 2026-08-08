var mysql = require('mysql');
var express = require('express');
var router = express.Router();
var con = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "adventurearcade"
});
router.post('/', (req, res, next) => {
    let name = req.body.name;
    let amount = req.body.amount;
    let count = req.body.count;
    let duration = req.body.duration;
    let ride = req.body.ride;
    let parkid = req.body.parkid;


    let str = "insert into tbl_package(packagename,amount,packagecount,timeduration,parkid) values (?,?,?,?,?)";
    con.query(str, [name, amount, count, duration,parkid], (err, result) => {
        if (err) throw err
        let packageid = result.insertId;
        if (result != "") {
            let strquery1 = "insert into tbl_packagedetails(packageid,rideid) values ?";
            // con.query(strquery1,[loginid,category]);
            let rideData = ride.map(rideId => [packageid, rideId]); // Create an array of tuples
            con.query(strquery1, [rideData], (err) => {
                console.log(strquery1, [rideData])
                if (err) throw err;
                res.send({ message: 'Success' });
            });
        }
        else {
            res.send({ message: 'Duplicate' })
        }
    });

})




module.exports = router;