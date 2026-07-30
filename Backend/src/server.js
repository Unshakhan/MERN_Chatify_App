import express, { response } from "express"
import dotenv from "dotenv";
import authRoutes from "./Routes/auth.route.js";
import msgRoutes from "./Routes/msg.route.js";
import path from "path"
import {connectDB} from "./lib/db.js"
import cookieparser from "cookie-parser"
import { ENV } from "./lib/env.js";
import cors from "cors"
import { app, server } from "./lib/socket.js";

const __dirname = path.resolve() //current folder ka path de deta hai.

const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "5mb" }));
app.use(cors({ origin: ENV.CLIENT_URL, credentials: true }));
app.use(cookieparser())

app.use("/api/auth", authRoutes)
app.use("/api/messages", msgRoutes)

// if(ENV.NODE_ENV === "production"){
//     app.use(express.static(path.join(__dirname,"../frontend/dist")))

//     app.get("*",(req,res)=>{
//         res.sendFile(path.join(__dirname,"../frontend/dist/index.html"))
//     })
// }

server.listen(PORT,()=>{
    console.log(`Server is running on ${PORT}`);
    connectDB()
})