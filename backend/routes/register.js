const express = require("express");
const router =express.Router();
const bcrypt =require("bcrypt");
const sql = require("../../database")

                                 // we are using this middleware to parse json object as in fetch we stringified user detail but we cannot directly store string in db so we make it an object again and then store
router.post("/register",async(req,res)=>{                    //making this aync function cuz we will use await and await can be used only inside an async function
     const { Name , Email , Password} = req.body;

     if(!Name || !Email || !Password ){
        res.status(404).json({
            message : "All fields Are required"
        })
        return

     }

     try{
         const Hash_pass = await bcrypt.hash(Password,10);                //here we have used await as we don't want promise object to be stored but we want to store hashed password
                                                                        //the 10 we used here implies whats dificulty of bycrypting pass 10 is noramal 11 is twice work need 
        sql.query("INSERT INTO Users(Name,Email,Hash_pass) VALUES(?,?,?)",[Name,Email,Hash_pass],(err,result)=>{
            if(err){
                return res.status(500).json({
                    message:"Server Encountered An Error"
                })
            }
            return res.status(201).json({
                message : "Registered Succesfully"
            })
        })
      
    
    }catch{
        return res.status(500).json({
            message:"Unexpected error occured"
        })
    }




})

module.exports=router;