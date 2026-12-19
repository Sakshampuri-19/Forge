
const express = require("express")
const sql = require("../../database")
const crypto = require("crypto")
const router = express.Router()

router.post("/board/:board_id/invite", async (req, res) => {

    const user_id = req.user.user_id
    const board_id = req.params.board_id
    const { email } = req.body;


    if (
    typeof email !== "string" ||
    !email.trim() ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
        ) {
    return res.status(400).json({
        message: "Valid Email Required"
        });
    }

const invited_email = email.trim().toLowerCase();

    try {

        const access = await sql.query(
            "SELECT * FROM boards WHERE id = $1 and owner_id = $2",
            [board_id, user_id]
        )

        if (access.rows.length === 0) {
            return res.status(403).json({
                message: "YOU AR NOT AUTHORISED "
            })
        }

        // Creating and hashing token
        const token = crypto.randomBytes(32).toString("hex")

        const token_hash = crypto
            .createHash("sha256")
            .update(token)
            .digest("hex")

        // Invitation expiry - 24 hours
        const expires_at = new Date(Date.now() + 24 * 60 * 60 * 1000)



        // Storing hashed token

        await sql.query("INSERT INTO board_invitations(board_id, token_hash, invited_email, expires_at, created_by) VALUES ($1, $2, $3, $4, $5)",[board_id,token_hash,invited_email,expires_at,user_id])

        const invitation_link =
            `https://forge-9hcf.netlify.app/?token=${token}`

        return res.status(201).json({
            message: "Invitation Created",
            invitation_link: invitation_link
        })

    } catch (err) {
        console.error("Create Invitation Error:", err)

        return res.status(500).json({
            message: "Unable To Create Invitation"
        })
    }
})

module.exports = router
