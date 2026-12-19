
const express = require("express");
const sql = require("../../database");
const router = express.Router();

router.post("/board/:board_id/task", async (req, res) => {
    const user_id = req.user.user_id;
    const board_id = req.params.board_id;
    const { task_text } = req.body;

    if (typeof task_text !== "string" || !task_text.trim()) {
        return res.status(400).json({
            message: "You Cannot Add Empty Task"
        });
    }

    try {
        const access = await sql.query(
            "SELECT * FROM board_members WHERE board_id = $1 AND user_id = $2",
            [board_id, user_id]
        );

        if (access.rows.length === 0) {
            return res.status(403).json({
                message: "Access Denied"
            });
        }

        const result = await sql.query(
            `INSERT INTO board_tasks
             (board_id, task_text, is_completed, created_by)
             VALUES ($1, $2, $3, $4)
             RETURNING *`,
            [board_id, task_text.trim(), false, user_id]
        );

        return res.status(201).json({
            message: "Task Added Successfully",
            task: result.rows[0]
        });

    } catch (err) {
        console.error("Add Board Task Error:", err);

        return res.status(500).json({
            message: "Error While Adding Task"
        });
    }
});

module.exports = router;
