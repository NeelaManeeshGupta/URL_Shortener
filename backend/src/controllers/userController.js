import e from "express";
import { User } from "../models/user/user.model.js";

export const getUserProfile = async (req, res) => {
    try {
        // Assuming user info is stored in req.user after authentication middleware
        const userid=req.user?.id;

        const presentUser=await User.findById(userid);

        if (!presentUser) {
     return res.status(404).json({ message: "User not found." });
   }

        return res.status(200).json( presentUser );

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal Server Error" });
    }
};