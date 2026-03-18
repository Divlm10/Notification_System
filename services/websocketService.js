import { getIO } from "../websocket/socketServer.js";

export function sendWebsocketNotification(job){
    const io=getIO();//access socket.io server instance
    if(!io)return;//server not intialized
    //send notification to specific user(rooms are strings)
    io.to(job.userId.toString()).emit("notification",job);
};