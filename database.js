const mysql = require("mysql");

const con = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'qwe123',
  database: 'minniejs',
  charset: "utf8mb4",
  connectionLimit: 10,
  port: '3306'
});

module.exports = {
  con       : con
};