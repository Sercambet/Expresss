const express = require ('express')    // Importación de Express

const app = express();                      // Creación de la aplicación Express

const PORT = 3000;                          // Inicialización del puerto

// Lanzar el servidor usando express 
app.listen( PORT, function() {
    console.log( `Server running on: http://localhost:${ PORT }` );
} );