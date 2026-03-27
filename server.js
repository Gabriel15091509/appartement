const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const appartementRoutes = require("./routes/appartementRoutes");

app.use("/api/appartements",appartementRoutes);

app.listen(3000,()=>{
console.log("Serveur lancé");
});