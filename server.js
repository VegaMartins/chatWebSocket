const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Serve os arquivos estáticos (nosso front-end)
app.use(express.static('public'));

// Quando um cliente se conecta via WebSocket
io.on('connection', (socket) => {
    //console.log('Um usuário conectou:', socket.id);

    // Agora o servidor recebe um objeto 'dados' (que contém nome e texto)
    socket.on('mensagem do chat', (dados) => {
        // Reenvia o objeto para TODOS os clientes conectados
        io.emit('mensagem do chat', dados);
    });

    socket.on('usuario entrou', (nome) => {

        io.emit('usuario entrou', `${nome} entrou no chat`);

    });

    socket.on('disconnect', () => {
        console.log('Usuário desconectou');
    });
});

server.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000');
});