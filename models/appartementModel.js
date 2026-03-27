const db = require("../config/db");

const Appartement = {

getAll:(callback)=>{
db.query("SELECT * FROM Appartement",callback);
},

create:(data,callback)=>{
db.query(
"INSERT INTO Appartement (design,loyer) VALUES (?,?)",
[data.design,data.loyer],
callback
);
},

update:(id,data,callback)=>{
db.query(
"UPDATE Appartement SET design=?,loyer=? WHERE numApp=?",
[data.design,data.loyer,id],
callback
);
},

delete:(id,callback)=>{
db.query(
"DELETE FROM Appartement WHERE numApp=?",
[id],
callback
);
},

stats:(callback)=>{
db.query(
`SELECT
SUM(loyer) as total,
MIN(loyer) as min,
MAX(loyer) as max
FROM Appartement`,
callback
);
}

};

module.exports = Appartement;