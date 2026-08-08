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
        let username=result[0].username
        let password=result[0].password
        let parkname=result[0].parkname

    let query = `UPDATE tbl_login set status='Active' where loginid='${loginid}'`;
    console.log(query);
    con.query(query, (err, rows) => {
        if (err) throw err;

        res.send({ message: 'Success' })



    });
    const mailOptions = {
        from: `"Adventure Arcade", "abintotennichan@gmail.com"`,
        to: `${email}`,
        subject: `Account Verified Successfully - Adventure Arcade`,
        html: ` <h2>Dear ${parkname},</h2>
    <p>🎉 We are excited to inform you that your account has been successfully <b>verified</b> by the Adventure Arcade team.</p>
    
    <p>You can now log in to your account using the following credentials:</p>
    <p><b>Username:</b> ${username}<br>
    <b>Password:</b> ${password}</p>

    <p>Please make sure to change your password after logging in for security purposes.</p>

    <br>
    <p>Thank you for partnering with Adventure Arcade!</p>
    <b>– The Adventure Arcade Team 🎢</b>`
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
