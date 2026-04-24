import express from "express";
import { fetchPreferences,updatePreferences } from "../controllers/preferenceController.js";

const router=express.Router();

router.get("/:userId",fetchPreferences);
router.post("/:userId",updatePreferences);

export default router;