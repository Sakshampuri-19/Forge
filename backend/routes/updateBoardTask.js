
const express = require("express")
const sql = require("../../database")
const router = express.Router()

router.patch("/boards/:board_id/tasks/:task_id", async (req, res) => {

    const user_id = req.user.user_id
    const board_id = req.params.board_id
    const task_id = req.params.task_id

    const { task_text, is_completed } = req.body

    // Checking incoming data
    if (
        typeof task_text !== "string" ||
        !task_text.trim() ||
        typeof is_completed !== "boolean"
    ) {
        return res.status(400).json({
            message: "Invalid task data"
        })
    }

    try {

        // Checking board membership
        const access = await sql.query(
            "SELECT * FROM board_members WHERE board_id = $1 AND user_id = $2",
            [board_id, user_id]
        )

        if (access.rows.length === 0) {
            return res.status(403).json({
                message: "You Are Not Authorised To This Board"
            })
        }

        // Updating the task
        const result = await sql.query(
            "UPDATE board_tasks SET task_text = $1, is_completed = $2 WHERE id = $3 AND board_id = $4 RETURNING *",
            [task_text.trim(), is_completed, task_id, board_id]
        )

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Task Not Found"
            })
        }

        return res.status(200).json({
            message: "Task Updated Successfully",
            task: result.rows[0]
        })

    } catch (err) {

        console.error("Update Board Task Error:", err)

        return res.status(500).json({
            message: "Error While Updating Task"
        })
    }

})

module.exports = router
