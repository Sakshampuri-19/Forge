
const express = require("express")
const sql = require("../../database")
const crypto = require("crypto")
const router = express.Router()

router.post("/boards/accept-invitation", async (req, res) => {

    const user_id = req.user.user_id
    const user_email = req.user.Email

    //using frontend we will retrieve token from url -  url may look like https/......./token="<token>"
    const { token } = req.body

    if (typeof token !== "string" || !token.trim()) {
        return res.status(400).json({
            message: "Invitation Token Required"
        })
    }

    const token_hash = crypto
        .createHash("sha256")
        .update(token)
        .digest("hex")

    let client

    try {

        //connex=ct og with db client
        client = await sql.connect()                    

        await client.query("BEGIN")

        // will give all detail about user whose token is .... 
        const invitation = await client.query(
            `SELECT * FROM board_invitations WHERE token_hash = $1 AND accepted_at IS NULL AND expires_at > CURRENT_TIMESTAMP FOR UPDATE`,
            [token_hash]
        )

        if (invitation.rows.length === 0) {
            await client.query("ROLLBACK")

            return res.status(400).json({
                message: "Expired or invitation is already used"
            })
        }

        const invite = invitation.rows[0]

        // Checking whether user is invited or not using email
        if (
            typeof user_email !== "string" ||
            invite.invited_email.trim().toLowerCase() !==
            user_email.trim().toLowerCase()
        ) {
            await client.query("ROLLBACK")

            return res.status(403).json({
                message: "This Invitation Was Not Created For You"
                
            })
        }

        const board_id = invite.board_id

        // Add user to board
        await client.query(
            `INSERT INTO board_members (board_id, user_id, role) VALUES ($1, $2, $3) ON CONFLICT (board_id, user_id) DO NOTHING`,[board_id, user_id, "member"])

        // Mark invitation as accepted
        // inside table it is null initially but as soon as user accepts now  we will prevent from anotther accepting of entry
        await client.query(
            `UPDATE board_invitations SET accepted_at = CURRENT_TIMESTAMP WHERE id = $1`, [invite.id]) 

        await client.query("COMMIT")

        return res.status(200).json({
            message: "Successfully Joined Board",
            board_id: board_id
        })

    } catch (err) {

        //checking if the client is connected
        if (client) {
            try {
                await client.query("ROLLBACK")
            } catch (rollbackError) {
                console.error("Rollback Error:", rollbackError)
            }
        }

        console.error("Accept Invitation Error:", err)

        return res.status(500).json({
            message: "Unable To Accept Invitation"
        })

    } finally {

        if (client) {
            client.release()
        }
    }
})

module.exports = router
