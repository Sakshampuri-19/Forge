const { Pool } = require("pg");

const pool = new Pool({                                //what is connection pool ?
    connectionString: process.env.DATABASE_URL
});

pool.on("connect", () => {
    console.log("Connected to Neon PostgreSQL");
});

pool.on("error", (err) => {
    console.error("Database error:", err);
});

module.exports = pool;