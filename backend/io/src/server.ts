import { Server } from 'socket.io'
import config from 'config'

const port = config.get<number>('server.port')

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

server.listen(port)
console.log(`IO server started on port ${port}`)
