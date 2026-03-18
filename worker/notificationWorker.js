import { getNotificationJob } from "../queue/notificationQueue.js";
import { sendWebsocketNotification } from "../services/websocketService.js";
import { saveNotification } from "../models/notificationModel.js";

console.log("Worker started...");

setInterval(async() =>{
    try{
        const job=await getNotificationJob();
        if(job){
            console.log("Processing job",job);
        }
        //persist in db
        saveNotification(job);//job sent as notification
        //send real time notification(to specific user)
        sendWebsocketNotification(job);
    }catch(err){
        console.error("Worker error",err);
    }
},1000);