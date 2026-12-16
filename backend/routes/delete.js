
const express = require("express");
const sql = require("../../database");
const router = express.Router();

router.delete("/Task/:task_id", async (req, res) => {

    try {
        const user_id = req.user.user_id;
        const { task_id } = req.params;

        const result = await sql.query(
            "DELETE FROM tasks WHERE task_id = $1 AND user_id = $2",
            [task_id, user_id]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({
                message: "Task not found"
            });

        }

        return res.status(200).json({
            message: "Task deleted successfully"
        });

    } catch (err) {
        console.error("Delete Task Error:", err);

        return res.status(500).json({
            message: "Server encountered an error"
        });
    }
});


module.exports = router;

