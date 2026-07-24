import express, { response } from "express"
import dotenv from "dotenv";
import authRoutes from "./Routes/auth.route.js";
import msgRoutes from "./Routes/msg.route.js";
import path from "path"
import {connectDB} from "./lib/db.js"
import cookieparser from "cookie-parser"
import { ENV } from "./lib/env.js";
import cors from "cors"

dotenv.config() //Ye line .env ko load karti hai.
const app = express()
const __dirname = path.resolve() //current folder ka path de deta hai.
console.log("this is dirname " + __dirname); //this is dirname D:\web and app\Node\MERN projects\Chatify-App\Backend

const PORT = process.env.PORT || 3000;

app.use(express.json())
app.use(cors({ origin: ENV.CLIENT_URL, credentials: true }));
app.use(cookieparser())

app.use("/api/auth", authRoutes)
app.use("/api/messages", msgRoutes)

if(process.env.NODE_ENV === "production"){
    app.use(express.static(path.join(__dirname,"../frontend/dist")))

    app.get("*",(req,res)=>{
        res.sendFile(path.join(__dirname,"../frontend/dist/index.html"))
    })
}

app.listen(PORT,()=>{
    console.log(`Server is running on ${PORT}`);
    connectDB()
})