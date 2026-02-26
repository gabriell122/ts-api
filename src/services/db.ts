import mysql from "mysql2/promise";

export const _db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "tcctestes",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});