// src/routes/healthroutes.js

const express = require("express");
const router = express.Router();

//importa el controlador health desde controllers
const { health } = require("../controllers/healthController");

//endpoint get /health
//en lugar de escribir la logica aqui delega al controlador
router.get("/health", health);

module.exports = router;