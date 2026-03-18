import {pool} from "../config/db.js";

export async function saveNotification(notification){
    const {userId,type,message}=notification;

    await pool.query(
        `INSERT INTO notifications(user_id,type,message)
        VALUES($1,$2,$3)`,
        [userId,type,message]
    );
}