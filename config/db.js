const mysql = require("mysql");

const db = mysql.createConnection({
  host: "mysql-gabriel1509.alwaysdata.net",
  user: "gabriel1509",
  password: "noumsnahitan",
  database: "gabriel1509_appartementbd"
});

db.connect(err => {
  if(err) console.log(err);
  else console.log("MySQL connecté");
});

module.exports = db;