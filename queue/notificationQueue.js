import {redis} from "./redisClient.js";

// const QUEUE="notif:queue";
// const RETRY_QUEUE="notif:retry";
// const DLQ="notif:dead";

const QUEUES={
     HIGH: "notif:high",
    MEDIUM: "notif:medium",
    LOW: "notif:low",
    RETRY: "notif:retry",
    DLQ: "notif:dead"
};

//add job to queue
export async function addNotificationJob(job){
    // await redis.lpush(QUEUE,JSON.stringify(job));
    const priority=job.priority || "MEDIUM";

    let queueName;

    switch(priority){
        case "HIGH" :
            queueName=QUEUES.HIGH;
            break;
        case "LOW":
            queueName=QUEUES.LOW;
            break;
        default:
            queueName=QUEUES.MEDIUM;
    }

    await redis.lpush(queueName,job);
};
//get job from queue
export async function getNotificationJob(){
    // const job=redis.rpop(QUEUE);
    // if(!job)return null;
    // // DEBUG
    // // const resolvedJob = await job;//nested promise->to get actual string

    // if (typeof job === "string") {
    //     return JSON.parse(job);
    // }

    // if (typeof job === "object") {
    //     return job; // already parsed
    // }

    //priority order
    const queues=[QUEUES.HIGH,QUEUES.MEDIUM,QUEUES.LOW];

    for(let q of queues){
        const job=await redis.rpop(q);
        if(job){
            return typeof job==="string" ? JSON.parse(job):job;
        }
    }

    return null;
};

export async function addRetryJob(job){
    // await redis.lpush(RETRY_QUEUE,job);
    const priority=job.priority || "MEDIUM";

    let queueName;
    switch (priority) {
        case "HIGH":
        queueName = QUEUES.HIGH;
        break;
        case "LOW":
        queueName = QUEUES.LOW;
        break;
        default:
        queueName = QUEUES.MEDIUM;
    }
    await redis.lpush(queueName,job);

};

export async function getRetryJob(){
    const queues=[QUEUES.HIGH,QUEUES.MEDIUM,QUEUES.LOW];

    for(let q of queues){
        const job=await redis.rpop(q);
        if(job){
            return typeof job==="string" ? JSON.parse(job):job;
        }
    }

    return null;
};

export async function addToDLQ(job){
    await redis.lpush(QUEUES.DLQ,job);
}

