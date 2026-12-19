
import { Server } from 'socket.io'

const PORT = Number(process.env.PORT) || 3000

const server = new Server({
    cors: {
        origin: '*'
    }
})

server.on('connection', (socket) => {
    console.log('new connection')

    socket.onAny((eventName, payload) => {
        console.log(eventName, payload)
        server.emit(eventName, payload)
    })
})

server.listen(PORT)

console.log(`IO server started on port ${PORT}`)