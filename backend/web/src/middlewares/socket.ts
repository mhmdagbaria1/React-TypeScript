import { NextFunction, Response, Request } from "express";
import { io, Socket } from "socket.io-client";
import config from "config";

const socket: Socket = io(config.get<string>("io.server"));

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
