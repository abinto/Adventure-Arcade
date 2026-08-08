var mysql = require('mysql');
var express = require('express');
var router = express.Router();
const nodemailer = require("nodemailer");
var con = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "adventurearcade"
});
router.post('/', (req, res, next) => {
  let name = req.body.name;
  let contact = req.body.contactno;
  let email = req.body.email;
  var regdate = new Date();
  let locationid = req.body.locationname;
  let username = req.body.username;
  let password = req.body.password;




  //inserting data to login table 

  let strquery = "INSERT INTO tbl_login(username,password,role,status) VALUES(?,?,?,?)";

  console.log(strquery)
  console.log(strquery, [username, password, 'School', 'Active'])
  con.query(strquery, [username, password, 'School', 'Active'], (err, result) => {

    //finding login id from login table
    //let query1 = SELECT MAX(login_id) as login_id from tbl_login; 

    // console.log(query1) 

    if (err) throw err

    let loginid = result.insertId;
    console.log(loginid)

    //inserting data to customer table with loginid from login table 

    let strquery1 = `INSERT INTO tbl_school(schoolname,email,contact,regdate,loginid,locationid) 
VALUES(?,?,?,?,?,?)`;

    console.log(strquery1);
    console.log(strquery1, [name, email, contact, regdate, loginid, locationid]);
    con.query(strquery1, [name, email, contact, regdate, loginid, locationid]);
    res.send({ message: 'Success' })

    const mailOptions = {
      from: `"Adventure Arcade", "abintotennichan@gmail.com"`,
      to: `${email}`,
      subject: `Welcome to Adventure Arcade – Your Account Credentials`,
      html: `<h2>Welcome to Adventure Arcade, ${username}!</h2>
    <p>Your account has been successfully registered in the <b>Adventure Arcade</b> system.</p>
    
    <p>Here are your login credentials:</p>
    <p><b>Username:</b> ${username}<br>
    <b>Password:</b> ${password}</p>
    
    <p>You can now log in to your account and explore amusement parks, book rides, and manage your packages easily.</p>
    <br>
    <p>Thank you for joining Adventure Arcade!</p>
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


module.exports = router;