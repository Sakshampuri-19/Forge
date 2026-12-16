


const express = require("express");
const sql = require("../../database");
const router = express.Router();

router.get("/user", async (req, res) => {

    try {
        const user_id = req.user.user_id;

        const result = await sql.query(
            "SELECT * FROM tasks WHERE user_id = $1",      // here tasks will be an array containing tasks like this      [ {},{},{}.. ]
            [user_id]
        );

        return res.status(200).json({
            tasks: result.rows
        });

    } catch (err) {
        console.error("Fetch Tasks Error:", err);

        return res.status(500).json({
            message: "Error while loading user's data"
        });
    }
});

module.exports = router;









