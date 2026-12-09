// index.js
const express = require('express');
const app = express();
const port = 3000;

let clients = [];

// Middleware para permitir CORS (solo para pruebas locales)
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  next();
});

// Endpoint de long polling
app.get('/events', (req, res) => {
  console.log('Cliente conectado, esperando datos...');
  // Mantener la conexión abierta
  clients.push(res);

  // Cerrar la conexión si se demora más de 30 segundos
  req.on('close', () => {
    clients = clients.filter(client => client !== res);
  });
});

// Simula el envío de datos nuevos cada 10 segundos
setInterval(() => {
  console.log('Enviando datos a los clientes...');
  clients.forEach(res => {
    res.json({ message: '¡Nuevo evento en el servidor!', timestamp: new Date() });
  });
  clients = []; // Reiniciar lista de clientes después de enviar
}, 10000);

app.listen(port, () => {
  console.log(`Servidor Long Polling en http://localhost:${port}`);
});
