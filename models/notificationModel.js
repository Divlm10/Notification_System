import { assert } from "console";
import {pool} from "../config/db.js";

export async function saveNotification(notification){
    const {userId,type,message}=notification;

    await pool.query(
        `INSERT INTO notifications(user_id,type,message)
        VALUES($1,$2,$3)`,
        [userId,type,message]
    );
}

export async function getUserNotifications(userId){
    const result= await pool.query(
        `SELECT * FROM notifications 
        WHERE user_id=$1
        ORDER BY created_at DESC`,
        [userId]
    );
    return result.rows;
}

export async function markAsRead(notificaitonId){
    await pool.query(
        `UPDATE notifications
        SET is_read=TRUE
        WHERE user_id=$1`,
        [notificaitonId]
    );
}

export async function markAllAsRead(userId) {
  await pool.query(
    `UPDATE notifications
     SET is_read = TRUE
     WHERE user_id = $1`,
    [userId]
  );
}