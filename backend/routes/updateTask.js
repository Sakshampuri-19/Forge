const express = require("express")
const sql = require("../../database")

const router = express.Router();

router.patch("/Task/:task_id",(req,res)=>{
    const task_id = req.params.task_id;
    const {task_text} = req.body;                  // we used this to verify ownership of the tasl soo no except owner can update task
    const user_id = req.user.user_id

    sql.query("update tasks set task_text = ?  where task_id = ? and user_id = ? ",[task_text,task_id,user_id],(err,result)=>{
        if(err){
            return res.status(500).json({
                message : "Can't update task"
            })

        }
        
        if (result.affectedRows === 0){
            return res.status(404).json({
                message : "Task not found"
            })
        }

        return res.status(200).json({
            message : "Task Updated Successfully"
        })
    })

})
module.exports =router;