const express = require("express")
const sql = require("../../database")
const router = express.Router()




router.get("/user",(req,res)=>{
    const user_id = req.user.user_id;

    sql.query("SELECT * FROM tasks where user_id = ?",[user_id],(err,result)=>{
        if (err){
            return res.status(500).json({
                message : "error while loading user;s data"
            })
        }
        res.status(200).json({
            tasks : result                                                 // here tasks will be an array containing tasks like this      [ {},{},{}.. ]
        })
    })
})

module.exports=router