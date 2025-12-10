const express = require('express');
const app = express();
const path = require('path');

// Después (usa la variable de entorno que asigna Render):
const PORT = process.env.PORT || 3000;

// Asegúrate de que tu app.listen use esa variable:
app.listen(PORT, () => {
  console.log(`Servidor web encendido en el puerto ${PORT}`);
});

// Servir archivos estáticos (HTML, CSS, JS) desde la carpeta 'public'
app.use(express.static(path.join(__dirname, 'public')));

});