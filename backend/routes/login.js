const express = require("express")
const router =express.Router();

const {sign} = require("../JWT")
const bcrypt = require("bcrypt")
const sql = require("../../database")
const secretKey = process.env.JWT_Secret;



router.post("/login",(req,res)=>{
    const {Email ,Password}=req.body;
    if (!Email || !Password) {
    return res.status(400).json({
        message: "Email and password are required"
            });
        }

    sql.query("SELECT * FROM Users where Email =? ",[Email],(err,result)=>{
        if(err){
            return res.status(500).json({
                message : "Error while fetching data"
            })
        }

        //result looks like this [  {  <all details of user > }  ]

        if (result.length === 0){
            return res.status(404).json({
                message :"details not found"
            })
        }
        const user = result[0]

        bcrypt.compare(Password,user.Hash_pass,(err,isMatch)=>{              // we won't be using conditions here we will use bcrypt.compare here because as we know while storing hash pass in db ther is a random value added and then hashed(salt) right soo salt is different every time soo using condition will not give true even if user entered correct password due to salt and that's why we use bcrypt comapre it gets the orignal salt used in hashed pass and then compare them
            if (err){
                return res.status(500).json({
                    message:  "Error whie fetching  Password"
                })
            }
            if(!isMatch){
                return res.status(401).json({
                    message : "Unauthorised user"
                })

            }
            const token = sign({                                      // payload
                user_id :user.id,
                Email :user.Email,
                role : user.role},secretKey)
                return res.status(200).json({
                    message : "You Are Logged In",
                    token :token                     //first token is the resposne that we will send whereas 2nd token is the jwt
                })
        })

         


        })
})

module.exports = router;