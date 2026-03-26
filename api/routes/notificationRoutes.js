import express from "express";
import { fetchNotifications,markNotification,markAllNotificationsRead} from "../controllers/notificationController.js";

const router=express.Router();

router.get("/:userId",fetchNotifications);

//READ
router.patch("/:id/read",markNotification);
router.patch("/user/:userId/read-all",markAllNotificationsRead);

export default router;
