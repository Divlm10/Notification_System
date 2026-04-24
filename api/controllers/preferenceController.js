import { upsertPreferences,getPreferences } from "../../models/preferenceModel.js";

export async function updatePreferences(req,res){
    try{
        const {userId}=req.params;
        await upsertPreferences(userId,req.body);//prefs=req.body

        res.json({message:"Preferences updated"});
    }
    catch(err){
        res.status(500).json({error:"failed"});
    }
}

export async function fetchPreferences(req,res){
    try{
        const {userId}=req.params;
        const prefs=getPreferences(userId);
        res.json(prefs);
    }catch(err){
        res.status(500).json({ error: "Failed" });
    }
}