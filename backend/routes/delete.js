

const express = require("express")
const sql = require("../../database")
const router = express.Router();





router.delete("/Task/:task_id",(req,res)=>{
    const task_id = req.params.task_id;
    const user_id = req.user.user_id;

    sql.query("Delete from tasks where task_id = ? and user_id = ?",[task_id,user_id],(err,result)=>{
        if(err){
            console.log("error is",err)

            return res.status(500).json({
                message : "Error occured while deleting task"
            })
        }
        if (result.affectedRows === 0){
            return res.status(404).json({
                message : "There Exist No Task To Delete "
            })
        }
        return res.status(200).json({
            message : "Task deleted successfully"
        })
    })
})
module.exports = router;