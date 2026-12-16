



const express = require("express");
const sql = require("../../database");
const router = express.Router();

router.post("/Task", async (req, res) => {

    try {
        const user_id = req.user.user_id;
        const { task_text } = req.body;                         // //we will get {task_text:"   "} from front end i.e, req.body and using {} we will store value of req.body in task_text

        if (!task_text || !task_text.trim()) {
            return res.status(400).json({
                message: "Empty task Cannot Be Added"
            });
        }

        await sql.query(
            "INSERT INTO tasks(task_text, user_id) VALUES($1, $2)",
            [task_text, user_id]
        );

        return res.status(201).json({
            message: "Task added successfully"
        });

    } catch (err) {
        console.error("Add Task Error:", err);

        return res.status(500).json({
            message: "Server encountered an error"
        });
    }
});

module.exports = router;