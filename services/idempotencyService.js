import {redis} from "../queue/redisClient.js";

export async function isDuplicate(eventId){
    const key=`notif:idem:${eventId}`;//unique Redis key per event

    const exists= await redis.get(key);

    return !!exists;//convert to boolean (processed=>true ->skip, null->false->new event)
}

export async function markProcessed(eventId){
    const key=`notif:idem:${eventId}`;
    //store for 1 hr(TTL)
    await redis.set(key, "processed", { ex: 3600 });
}