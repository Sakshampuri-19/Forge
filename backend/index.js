
require("dotenv").config({ path: "./secret.env" });    // node doesnt automatically read .env that's why we write dotenv adn we can load that using process      

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors({
    origin: "http://127.0.0.1:5500"
}));

app.use(express.json());

const authorization = require("./middleware/authorization")
const dbconnection = require("../database")


const register =require("./routes/register");
app.use("/Forge",register)



const login = require("./routes/login")
app.use("/Forge",login)



const user = require("./routes/Tasks")
app.use("/Forge",authorization,user)



const addTask =require("./routes/addTask")
app.use("/Forge",authorization,addTask)



const update = require("./routes/updateTask")
app.use("/Forge",authorization,update)



const del = require("./routes/delete");
app.use("/Forge", authorization,del)




app.listen(5000, () => {
    console.log("Forge server running on port 5000");
});