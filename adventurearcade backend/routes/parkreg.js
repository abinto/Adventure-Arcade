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
router.post('/',(req,res,next)=>{ 
    let name = req.body.name; 
    let contact = req.body.contactno; 
    let email = req.body.email; 
    var regdate = new Date(); 
    let image = req.body.image; 
    let count = req.body.count;
    let locationid = req.body.locationname;
    let username = req.body.username; 
    let password = req.body.password; 
    let categoryid = req.body.categoryid; 

    let role = "park"; 
    let status = "requested"; 
 
    //inserting data to login table 
 
    let strquery = "INSERT INTO tbl_login(username,password,role,status) VALUES(?,?,?,?)"; 
 
    console.log(strquery) 
    console.log(strquery,[username,password,role,status]) 
    con.query(strquery, [username,password,role,status],(err,result)=>{ 
 
     //finding login id from login table
      //let query1 = SELECT MAX(login_id) as login_id from tbl_login; 
 
   // console.log(query1) 
      
   if(err)throw err 
             
   let loginid = result.insertId; 
   console.log(loginid) 

//inserting data to customer table with loginid from login table 

let strquery1=`INSERT INTO tbl_park(parkname,email,contact,regdate,loginid,image,count,locationid,categoryid) 
VALUES(?,?,?,?,?,?,?,?,?)`; 

console.log(strquery1); 
console.log(strquery1,[name,email,contact,regdate,loginid,image,count,locationid,categoryid]); 
con.query(strquery1,[name,email,contact,regdate,loginid,image,count,locationid,categoryid]); 
res.send({ message: 'Success' }) 



const mailOptions = { 
   from: `"Adventure Arcade", "abintotennichan@gmail.com"`, 
   to: `${email}`, 
   subject: `Adventure Arcade !! \n Your account has registered in Adventure Arcade..\n Please wait for admin verfication` , 
   html: `<h2>Welcome to Adventure Arcade!</h2>
      <p>Your account has been successfully registered in the Adventure Arcade system.</p>
      <p>Please wait for admin verification before accessing your dashboard.</p>
      <br>
      <p>Thank you for joining us,</p>
      <b>Adventure Arcade Team 🎢</b>` 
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

 transporter.sendMail(mailOptions,  (err, info) => { 
   if(err)  
       console.log(err); 
    
   console.log(info); 
 }) 
 console.log(123) 

}); 


//   let age=req.body.txtage; 
//   let pswd=req.body.txtpswd; 

}) 

module.exports = router;
