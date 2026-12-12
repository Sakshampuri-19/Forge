const mysql = require( "mysql2");

const connection = mysql.createConnection({

    host :"localhost",
    user:"root",
    password:"1234",
    database:"Forge"
}
)

connection.connect((err)=>{
    if (err){
        console.log("Database cannot be used",err)
    }

    console.log("database connected")
})

module.exports=connection