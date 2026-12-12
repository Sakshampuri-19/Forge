const express = require("express")
const sql = require("../../database")
const router = express.Router();



router.post("/Task",(req,res)=>{

    const user_id = req.user.user_id;
    const {task_text} = req.body;        //we will get {task_text:"   "} front frint end i.e, req.body and using {} we will store value of req.body in teas_text

    if (!task_text ) {             
    return res.status(400).json({
        message: "Empty task Cannot Be Added"
    });
}

    sql.query("Insert into tasks(task_text,user_id) values(?,?)",[task_text,user_id],(err,result)=>{
        if (err){
            return res.status(500).json({
                message : "Error while adding task"
            })
        }
       
        return res.status(200).json({
            message : "task added successfully"
        })
    

       
    })
})

module.exports =router