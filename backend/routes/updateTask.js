
const express = require("express");
const sql = require("../../database");

const router = express.Router();

router.patch("/Task/:task_id", async (req, res) => {

    try {
        const task_id = req.params.task_id;
        const { task_text } = req.body;
        const user_id = req.user.user_id;

        // Update task only if it belongs to the logged-in user
        const result = await sql.query(
            "UPDATE tasks SET task_text = $1 WHERE task_id = $2 AND user_id = $3",
            [task_text, task_id, user_id]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        return res.status(200).json({
            message: "Task Updated Successfully"
        });

    } catch (err) {
        console.error("Update Task Error:", err);

        return res.status(500).json({
            message: "Can't update task"
        });
    }
});

module.exports = router;

