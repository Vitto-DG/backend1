// server.js
const WebSocket = require('ws');

const wss = new WebSocket.Server({ port: 8080 });

wss.on('connection', function connection(ws) {
  // TODO: Manejar mensajes entrantes y enviar respuesta
  console.log('¡Nuevo cliente conectado!');

  ws.on('message', function incoming(message) {
    console.log('Recibido del cliente: %s', message);

    ws.send(`Servidor recibió tu mensaje: ${message}`);
  });

  ws.on('close', () => {
    console.log('Cliente desconectado');
  });
});

console.log('Servidor WebSocket escuchando en ws://localhost:8080');

/*
  Cliente HTML (guardar como client.html y abrir en navegador):

  <!DOCTYPE html>
  <html lang="es">
  <head>
    <meta charset="UTF-8" />
    <title>Cliente WebSocket</title>
  </head>
  <body>
    <h1>Cliente WebSocket</h1>
    <button id="connectBtn">Conectar</button>
    <button id="sendBtn" disabled>Enviar Mensaje</button>
    <div id="log"></div>

    <script>
      // TODO: Implementar conexión WebSocket y manejo de eventos
    </script>
  </body>
  </html>
*/
