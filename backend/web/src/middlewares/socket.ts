
import { NextFunction, Response, Request } from "express";
import { io, Socket } from "socket.io-client";

const socket: Socket = io(
    process.env.IO_SERVER || "https://socket-backend-sjxa.onrender.com",
    {
        autoConnect: true
    }
);

declare global {
    namespace Express {
        interface Request {
            ioSocket: Socket;
        }
    }
}

export default function socketMiddleware(
    req: Request,
    res: Response,
    next: NextFunction
) {
    req.ioSocket = socket;
    next();
}
