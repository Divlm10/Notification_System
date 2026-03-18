import {Server} from "socket.io";

let io;

export function initSocket(server){ //to connect on http server over app
    io=new Server(server,{
        cors:{
            origin:"*",
        },
    });

    io.on("connection",(socket)=>{
        console.log("User connected",socket.id);
        //join user specific room
        socket.on("join",(userId)=>{
            socket.join(userId.toString());
            console.log(`User ${userId} joined room`);
        });

        socket.on("disconnect",(userId)=>{
            console.log("User disconnected",socket.id);
        });
    });
}

export function getIO(){
    return io;
};