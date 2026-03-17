// src/routes/healthroutes.js

const express = require("express");
const router = express.Router();

//endpoint get /
//req: peticion del cliente
//res: respuesta del servidor
router.get("/", (req, res)=>{
    //Responde texto simple para comprobar que el servidor corre
    res.status(200).send("API Express funcionando");
});

//exporta el router para montarlo en app.js
module.exports = router;