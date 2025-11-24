import express from "express"
import {signup, login, addContent, getContent, deleteContent} from "../controllers/controller.js"
import { authMiddleware } from "../midddlewares/auth.middleware.js"
import { sign } from "crypto"

const router = express.Router()


// --------------------------- Auth Routes -----------------------------------

router.post("/signup", signup);
router.post("/login", login);
// router.post("/logout", authMiddleware, logout);

// --------------------------- Content Routes --------------------------------

router.post("/content", authMiddleware, addContent);
router.get("/content", authMiddleware, getContent);
router.delete("/content/:id", authMiddleware, deleteContent);


export default router