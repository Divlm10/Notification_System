import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { redis } from "../queue/redisClient.js";

import { addNotificationJob } from "../queue/notificationQueue.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

console.log("SERVER STARTED ✅");

app.get("/", (req, res) => {
  res.send("Notification system running");
});

app.get("/test-redis", async (req, res) => {

  try {
    await redis.set("test","hello");
    const val=redis.get("test");

    res.json({ val });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Redis failed" });
  }
});

//add notification
app.post("/notify",async(req,res)=>{
    console.log("JOB RECEIVED:", req.body, typeof req.body);
    try{
        const job=req.body;//body containing userid,type,mssg
        await addNotificationJob(job);//queue.lpush
        res.json({message:"Notification queued"});
    }
    catch(err){
        console.error(err);
        res.status(500).json({error:"Faield to queue notificaiton"});
    }
});

const PORT=3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});