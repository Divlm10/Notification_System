import { getNotificationJob } from "../queue/notificationQueue.js";

console.log("Worker started...");

setInterval(async() =>{
    try{
        const job=await getNotificationJob();
        if(job){
            console.log("Processing job",job);
        }
    }catch(err){
        console.error("Worker error",err);
    }
},1000);