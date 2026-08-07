import { io } from "socket.io-client";

let socket;

const getSocket = () => {
    if (!socket) {
        socket = io(process.env.NEXT_PUBLIC_API_URL, {
            withCredentials: true,
        });
    }

    return socket;
};

export default getSocket;