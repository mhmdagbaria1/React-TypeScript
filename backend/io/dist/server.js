"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const socket_io_1 = require("socket.io");
const PORT = Number(process.env.PORT) || 3000;
const server = new socket_io_1.Server({
    cors: {
        origin: '*'
    }
});
server.on('connection', (socket) => {
    console.log('new connection');
    socket.onAny((eventName, payload) => {
        console.log(eventName, payload);
        server.emit(eventName, payload);
    });
});
server.listen(PORT);
console.log(`IO server started on port ${PORT}`);
