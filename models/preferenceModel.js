import {pool} from "../config/db.js";

export async function getPreferences(userId) {
    const result = await pool.query(
        `SELECT * FROM notification_preferences WHERE user_id = $1`,
        [userId]
    );

    if (result.rows.length === 0) {
        //create default preferences
        await pool.query(
        `INSERT INTO notification_preferences (user_id)
        VALUES ($1)`,
        [userId]
        );

        return {
            user_id: userId,
            email: true,
            websocket: true,
            sms: false
        };
    }

    return result.rows[0];
}

export async function upsertPreferences(userId,prefs){
    const {email,websocket,sms}=prefs;//extract passed preferences
    await pool.query(
        `INSERT INTO notification_preferences (user_id,email,websocket,sms)
        VALUES($1,$2,$3,$4)
        ON CONFLICT (user_id)
        DO UPDATE SET
            email=EXCLUDED.email,
            websocket=EXCLUDED.websocket,
            sms=EXCLUDED.sms`,
        [userId,email,websocket,sms]
    );
}
