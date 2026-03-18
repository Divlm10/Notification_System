import {redis} from "./redisClient.js";

const QUEUE="notif:queue";

//add job to queue
export async function addNotificationJob(job){
    await redis.lpush(QUEUE,JSON.stringify(job));
}
//get job from queue
export async function getNotificationJob(){
    const job=redis.rpop(QUEUE);
    if(!job)return null;
    // DEBUG
    // const resolvedJob = await job;//nested promise->to get actual string

    if (typeof job === "string") {
        return JSON.parse(job);
    }

    if (typeof job === "object") {
        return job; // already parsed
    }

    return null;
}