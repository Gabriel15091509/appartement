const Appartement = require("../models/appartementModel");

exports.getAll = (req,res)=>{
Appartement.getAll((err,result)=>{
if(err) res.send(err);
else res.json(result);
});
};

exports.create = (req,res)=>{
Appartement.create(req.body,(err,result)=>{
if(err) res.send(err);
else res.json({message:"Ajout réussi"});
});
};

exports.update = (req,res)=>{
Appartement.update(req.params.id,req.body,(err)=>{
if(err) res.send(err);
else res.json({message:"Modification réussie"});
});
};

exports.delete = (req,res)=>{
Appartement.delete(req.params.id,(err)=>{
if(err) res.send(err);
else res.json({message:"Suppression réussie"});
});
};

exports.stats = (req,res)=>{
Appartement.stats((err,result)=>{
if(err) res.send(err);
else res.json(result[0]);
});
};