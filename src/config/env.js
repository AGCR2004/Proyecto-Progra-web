//importa la libreria dotenv, que lee el archivo .env
const dotenv = require ("dotenv");

//ejecuta dotenv para cargar las variables de .env en process.env
dotenv.config();

//lee el puerto desde variables de entorno.
//si port no existe, usa 300 como por valor por defecto.
const PORT = process.env.PORT || 3000;

//Exporta PORT para usarlo en otros archivos (como app.js)
module.exports = {PORT};
