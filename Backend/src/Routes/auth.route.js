import express from "express"
import {signup,login,logout,updateProfile} from "../controllers/auth.controller.js"
import { protectRoute } from "../middlewere/auth.middlewere.js"
import { arcjetProtection } from "../middlewere/arcjet.middleware.js";

const Router = express.Router()
Router.use(arcjetProtection);
Router.post("/signup",signup)
Router.post("/login",login)
Router.post("/signout",logout)
Router.put("/update-Profile",protectRoute,updateProfile)
Router.get("/check", protectRoute, (req, res) => res.status(200).json(req.user));
export default Router