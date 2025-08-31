import express from "express"
import {login, logout, register} from "../controllers/adminController.js"
import { verifyToken } from "../middleware/userAuth.js";


const adminRouter = express.Router();



adminRouter.post("/register", verifyToken, register)
adminRouter.post("/login", login)
adminRouter.post("/logout", logout)



export default adminRouter;
