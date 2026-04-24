import {redis} from "../queue/redisClient.js";

export async function handleBatch(job){
    const key = `notif:batch:${job.userId}:${job.type}`;

    const count=await redis.incr(key);//increment count
    if(count===10){
        //set expiry(10 sec window)
        await redis.expire(key,10);
    }
    return count;
};
