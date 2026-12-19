
const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const sql = require("../../database");



router.post("/register", async (req, res) => {                         ////making this aync function cuz we will use await and await can be used only inside an async function

    const { Name, Email, Password } = req.body;
    if (!Name || !Email || !Password) {
    return res.status(400).json({
        message: "All fields are required"
    });
}

    try {

        const Hash_pass = await bcrypt.hash(Password, 10);         //the 10 we used here implies whats dificulty of bycrypting pass 10 is noramal 11 is twice work need 

 
        await sql.query(
            "INSERT INTO users(name, email, hash_pass) VALUES($1, $2, $3)",
            [Name, Email, Hash_pass]
        );

        //await sql.query(Name)**   -> sql injection
        return res.status(201).json({
            message: "Registered Successfully"
        });


    } catch (err) {

        console.error("Registration Error:", err);

        return res.status(500).json({
            message: "Unexpected error occurred"
        });
    }
});

module.exports = router;

