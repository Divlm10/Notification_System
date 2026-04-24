import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import http from "http";
import { redis } from "../queue/redisClient.js";

import { addNotificationJob } from "../queue/notificationQueue.js";
import { initSocket } from "../websocket/socketServer.js";

import notificationRoutes from "./routes/notificationRoutes.js";
import preferenceRoutes from "./routes/preferenceRoutes.js";



dotenv.config();

const app = express();
const server=http.createServer(app);//create http server on app for socket.io to attach
//intialize socket
initSocket(server);

app.use(cors());
app.use(express.json());

console.log("SERVER STARTED");

app.get("/", (req, res) => {
  res.send("Notification system running");
});

// app.get("/test-redis", async (req, res) => {

//   try {
//     await redis.set("test","hello");
//     const val=redis.get("test");

//     res.json({ val });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: "Redis failed" });
//   }
// });


app.get("/clear-queues", async (req, res) => {
  await redis.del("notif:high");
  await redis.del("notif:medium");
  await redis.del("notif:low");
  res.send("Queues cleared ✅");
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
        res.status(500).json({error:"Failed to queue notificaiton"});
    }
});
//ROUTES
app.use("/notifications",notificationRoutes);//register notification route in server
app.use("/preferences",preferenceRoutes);

const PORT=3000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});