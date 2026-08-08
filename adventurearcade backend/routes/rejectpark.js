var express = require('express');
var router = express.Router();
var mysql = require('mysql');
const nodemailer = require("nodemailer");
var con = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "adventurearcade"
});
router.post('/', (req, res, next) => {

    let loginid = req.body.loginid;
    let qry=`select * from tbl_park p inner join tbl_login l on l.loginid=p.loginid where p.loginid='${loginid}'`;
    con.query(qry,(err,result)=>{

        let email=result[0].email
 
        let parkname=result[0].parkname

    let query = `UPDATE tbl_login set status='Rejected' where loginid='${loginid}'`;
    console.log(query);
    con.query(query, (err, rows) => {
        if (err) throw err;

        res.send({ message: 'Success' })



    });
    const mailOptions = {
        from: `"Adventure Arcade", "abintotennichan@gmail.com"`,
        to: `${email}`,
        subject: `Account Verification Failed - Adventure Arcade`,
        html: ` <h2>Dear ${parkname},</h2>
    <p>We regret to inform you that your account verification request has been <b>rejected</b> by the Adventure Arcade team.</p>
    
    <p>This may be due to incomplete information, invalid details, or policy compliance issues.</p>

    <p>If you believe this was a mistake or would like to reapply, please contact our support team or resubmit your application with valid details.</p>

    <br>
    <p>Thank you for your interest in partnering with Adventure Arcade.</p>
    <b>– The Adventure Arcade Team 🎢</b>.`
    };
    const transporter = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 587,
        secure: false,
        auth: {
            user: "abintotennichan@gmail.com",
            pass: "ncmwwkiaywvwvdkl"
        }
    });
    transporter.sendMail(mailOptions, (err, info) => {
        if (err)
            console.log(err);

        console.log(info);
    })
    console.log(123)
});

})

module.exports = router
