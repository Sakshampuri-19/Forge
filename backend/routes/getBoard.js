


const express = require("express");
const sql = require("../../database");

const router = express.Router();

router.get("/Board", async (req, res) => {

    try {
        const user_id = req.user.user_id;

        const result = await sql.query(`SELECT boards.*FROM boards INNER JOIN board_members ON boards.id = board_members.board_id WHERE board_members.user_id = $1`,
            [user_id]
        );

        return res.status(200).json({

            //result row will contain  Board_id Owner_id Board_name Created_At
            boards: result.rows
        });

    } catch (err) {
        console.error("Get Boards Error:", err);

        return res.status(500).json({
            message: "Error While Fetching Boards"
        });
    }
});

module.exports = router;
