
const express = require("express");
const sql = require("../../database");

const router = express.Router();

router.post("/create-board", async (req, res) => {
    const { Board_Name } = req.body;
    const user_id = req.user.user_id;

    if (typeof Board_Name !== "string" || !Board_Name.trim()) {
        return res.status(400).json({
            message: "Board Name Is Required!"
        });
    }

    try {

        
        const result = await sql.query(`INSERT INTO boards (board_name, owner_id)VALUES ($1, $2) RETURNING *`,[Board_Name.trim(), user_id]
        );

        const board = result.rows[0];
        const board_id = board.id;

        await sql.query(
            `INSERT INTO board_members (board_id, user_id, role)
             VALUES ($1, $2, $3)`,
            [board_id, user_id, "owner"]
        );

        return res.status(201).json({
            message: "Board Successfully Created",
            board: board
        });

    } catch (err) {
        console.error("Error While Creating Board:", err);

        return res.status(500).json({
            message: "Error Can't Create Board"
        });
    }
});

module.exports = router;
