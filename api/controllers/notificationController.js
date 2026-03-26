import { getUserNotifications,markAsRead,markAllAsRead } from "../../models/notificationModel.js";

export async function fetchNotifications(req,res){
    try{
        const {userId}=req.params;
        const notifications= await getUserNotifications(userId);

        return res.json(notifications);
    }catch(err){
        console.error(err);
        res.status(500).json({error : "Failed to fetch notifications"});
    }
};

export async function markNotification(req,res){
    try{
        const {id} =req.params;
        await markAsRead(id);//called with notificationId
        
        res.json({message:"Marked as read ✅"});
    }catch(err){
        console.error(err);
        res.status(500).json({error:"Failed to update"});
    }
};

export async function markAllNotificationsRead(req, res) {
  try {
    const { userId } = req.params;

    await markAllAsRead(userId);

    res.json({ message: "All notifications marked as read ✅" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed" });
  }
}

