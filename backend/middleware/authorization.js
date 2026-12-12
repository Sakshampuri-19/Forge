//verifying whether user is verified or not using TOKEN


const express = require("express");

const secretKey = process.env.JWT_Secret;

const { verify }= require("../JWT");


function authorization(req,res,next){
    const authHeader = req.headers.authorization    // header contains extra info and we extracting  AUTHORIZATION from it4
  
    if (!authHeader) {
    return res.status(401).json({
        message: "Token Not Found"
    });
}



    
    //authorization contain of bearer and token in form of [ bearer  token]//

    const token =authHeader.split(" ")[1] ;
    

    const user = verify(token,secretKey)      //It will return payload if user exist and if user doesn't exist we will hacew false value

    if(!user){
        return res.status(401).json({
            message:"Invalid Token"
        })
    }

    req.user=user                                //we are storing payload in current user after verifying the user
                                                //  we  attach payload information with user  so next middleaware can also have that information


    next()

};

module.exports=authorization