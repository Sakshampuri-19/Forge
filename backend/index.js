

const path = require("path");

require("dotenv").config({                      /* config- dotenv used for reading .env file  and to load them we use process and it can be used by config only
                                               /* __dirname tells current foleder we are in*/
    path: path.join(__dirname, "secret.env")
});

/* using path.join we will get whole path like forge/codes/backend/secretkey

   // node doesnt automatically read .env that's why we write dotenv and we can load that using process      
/* now we wont need this as we are going to uplaod secret key in railway -> variable but with using process we can still use it anywhere*/

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors({
    origin: [
        "https://forge-9hcf.netlify.app",
        "http://127.0.0.1:5500",
        "https://deploy-preview-1--forge-9hcf.netlify.app"
    ]
}));

/*BUT NOW WE WILL NOT BE USING LOCAL FRONTEND SO WE GOTTA CHANGE CORS too*/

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


const createBoard =require("./routes/createBoard")
app.use("/Forge",authorization,createBoard)


const getBoard = require("./routes/getBoard")
app.use("/Forge",authorization,getBoard)


const deleteBoardTask = require("./routes/deleteBoardtask")
app.use("/Forge",authorization,deleteBoardTask)


const updateBoard = require("./routes/updateBoardTask")
app.use("/Forge",authorization,updateBoard)



const addBoardTask = require("./routes/addBoardTask");
app.use("/Forge", authorization, addBoardTask);

const getBoardTasks = require("./routes/getboardTasks");
app.use("/Forge", authorization, getBoardTasks);

const createInvitation = require("./routes/createInvitation");
app.use("/Forge", authorization, createInvitation);

const acceptInvitation = require("./routes/acceptInvitation");
app.use("/Forge", authorization, acceptInvitation);


const deleteBoard = require("./routes/deleteBoard")
app.use("/Forge",authorization,deleteBoard)


/*Now we are not running it locally so local port won't work 
and as we are using railway soo process.env.PORT gets the port assigned by Railway.*/

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Forge server running on port ${PORT}`);
})