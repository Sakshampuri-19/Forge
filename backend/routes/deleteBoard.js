
const express = require("express");
const sql = require("../../database");

const router = express.Router();

router.delete("/delete-board/:board_id", async (req, res) => {

    const board_id = req.params.board_id;
    const user_id = req.user.user_id;

    if (!board_id ) {
        return res.status(400).json({
            message: "Valid Board ID Required"
        });
    }

    try {

        const result = await sql.query(
            `SELECT * FROM boards WHERE id = $1`,
            [board_id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Board Not Found"
            });
        }

        const board = result.rows[0];

        if (board.owner_id !== user_id) {
            return res.status(403).json({
                message: "Only Board Owner Can Delete This Board"
            });
        }

        await sql.query(
            `DELETE FROM board_tasks WHERE board_id = $1`,
            [board_id]
        );

        await sql.query(
            `DELETE FROM board_invitations WHERE board_id = $1`,
            [board_id]
        );

        await sql.query(
            `DELETE FROM board_members WHERE board_id = $1`,
            [board_id]
        );

        await sql.query(
            `DELETE FROM boards WHERE id = $1`,
            [board_id]
        );

        return res.status(200).json({
            message: "Board Successfully Deleted"
        });

    } catch (err) {

        console.error("Delete Board Error:", err);

        return res.status(500).json({
            message: "Unable To Delete Board"
        });
    }
});

module.exports = router;
