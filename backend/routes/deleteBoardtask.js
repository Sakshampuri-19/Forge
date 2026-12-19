


const express = require("express");
const sql = require("../../database");
const router = express.Router();

router.delete("/boards/:board_id/tasks/:task_id", async (req, res) => {
    const user_id = req.user.user_id;
    const board_id = req.params.board_id;
    const task_id = req.params.task_id;

    try {

        const access = await sql.query("SELECT * FROM board_members WHERE board_id = $1 AND user_id = $2",[board_id, user_id]);

        if (access.rows.length === 0) {
            return res.status(403).json({
                message: "Access Denied"
            });
        }

        // Now delete the task
        const result = await sql.query(
            `DELETE FROM board_tasks
             WHERE id = $1 AND board_id = $2
             RETURNING *`,
            [task_id, board_id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Task Not Found"
            });
        }

        return res.status(200).json({
            message: "Task Deleted Successfully",
            task: result.rows[0]
        });

    } catch (err) {
        console.error("Delete Board Task Error:", err);

        return res.status(500).json({
            message: "Error While Deleting Task"
        });
    }
});

module.exports = router;
