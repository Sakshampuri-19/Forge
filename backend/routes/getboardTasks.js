const express = require("express")
const sql = require("../../database")
const router = express.Router()

router.get("/board/:board_id/tasks",async (req,res)=>{

    const user_id = req.user.user_id;
    const board_id = req.params.board_id

    try{

        const access = await sql.query
        ("SELECT * FROM  board_members where user_id = $1 and board_id = $2",[user_id,board_id]);

        if(access.rows.length === 0){
            return res.status(403).json({
                message : "You Are Not Allowed To Use This Board"
            })
        }
        const result = await sql.query("SELECT * FROM board_tasks where board_id = $1",[board_id])

        return res.status(200).json({
            tasks : result.rows
        }
        )

        
    }catch(err){
        return res.status(500).json({
            message : `error while loading tasks${err} `,
        })
    }
})

module.exports = router