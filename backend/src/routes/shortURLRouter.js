import { Router } from "express";
import { isLoggedIn } from "../middlewares/authMiddleware.js";
import { createShortUrl } from "../controllers/shortUrlController.js";
import { getLongUrl } from "../controllers/shortUrlController.js";
import { get } from "mongoose";

export const shortURLRouter = Router();

shortURLRouter.post("/", isLoggedIn, createShortUrl);

shortURLRouter.get(":/shortcode", getLongUrl);

export default shortURLRouter;
