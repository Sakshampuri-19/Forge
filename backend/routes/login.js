

const express = require("express");
const router = express.Router();

const { sign } = require("../JWT");
const bcrypt = require("bcrypt");
const sql = require("../../database");

const secretKey = process.env.JWT_SECRET;

router.post("/login", async (req, res) => {

    const { Email, Password } = req.body;

    try {

        // Fetch user from PostgreSQL
        const result = await sql.query(
            "SELECT * FROM users WHERE email = $1",
            [Email]
        );

        // PostgreSQL stores returned rows inside result.rows
        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Details not found"
            });
        }

        const user = result.rows[0];

        // Compare entered password with stored hashed password
        const isMatch = await bcrypt.compare(                                           // we won't be using conditions here we will use bcrypt.compare here because as we know while storing hash pass in db ther is a random value added and then hashed(salt) right soo salt is different every time soo using condition will not give true even if user entered correct password due to salt and that's why we use bcrypt comapre it gets the orignal salt used in hashed pass and then compare them
            Password,
            user.hash_pass
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Unauthorised user"
            });
        }

        // Generate JWT
        const token = sign({
            user_id: user.id,
            Email: user.email,
            role: user.role
        }, secretKey);

        return res.status(200).json({
            message: "You Are Logged In",
            token: token                                        //first token is the resposne that we will send whereas 2nd token is the jw
        });

    } catch (err) {

        console.error("Login Error:", err);

        return res.status(500).json({
            message: "Unexpected error occurred"
        });
    }
});

module.exports = router;
