import { getNotificationJob,addRetryJob,getRetryJob ,addToDLQ} from "../queue/notificationQueue.js";
import { sendWebsocketNotification } from "../services/websocketService.js";
import { saveNotification } from "../models/notificationModel.js";
import { getPreferences } from "../models/preferenceModel.js";
import { handleBatch } from "../services/batchService.js";
import { isDuplicate, markProcessed } from "../services/idempotencyService.js";

console.log("Worker started...");

async function processJob(job) {
  try {
    console.log("Processing job:", job);

    //check duplicate
    if(job.eventId){
      const duplicate=await isDuplicate(job.eventId);

      if(duplicate){
        //true->skip
        console.log("Skipping duplicate event:",job.eventId);
        return;
      }
    }

    // simulate failure for testing
    if (Math.random() < 0.3) {
      throw new Error("Random failure");
    }

    const count=await handleBatch(job);
    if(count===1){//only 1 or first notif
      job.message="Someone liked your post";
    }else{
      job.message=`${count} people liked your post`;
    }

    await saveNotification(job);
    //mark as processed
    if (job.eventId) {
      await markProcessed(job.eventId);
    }
    // sendWebsocketNotification(job);
    const prefs=await getPreferences(job.userId);
    console.log("PREFERENCES:", prefs);
    //default fallback
    const websocketEnabled=prefs?.websocket ?? true;
    
    if(websocketEnabled){
        sendWebsocketNotification(job);
    }else{
        console.log("WebSocket disabled for user");
    }

    //  console.log("✅ Sent:", job.message);
     console.log("✅ Success");

  } catch (err) {
    console.error("❌ Failed:", err.message);

    // add retry count
    job.retryCount = (job.retryCount || 0) + 1;

    if (job.retryCount <= 3) {
      console.log("Retrying...", job.retryCount);   

      await addRetryJob(job);
    } else {
      console.log("Sending to DLQ");
      await addToDLQ(job);
    }
  }
}

//main queue processor
setInterval(async() => {
    const job=await getNotificationJob();
    if(job)await processJob(job);
}, 1000);
//retry queue processor
setInterval(async()=>{
    const job=await getRetryJob();
    if(job)await processJob(job);
},3000);