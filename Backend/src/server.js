import express, { response } from "express"
import dotenv from "dotenv";
import authRoutes from "./Routes/auth.route.js";
import msgRoutes from "./Routes/msg.route.js";

dotenv.config()
const app = express()
const PORT = process.env.PORT || 3000;

app.use("/api/auth", authRoutes)
app.use("/api/messages", msgRoutes)


app.listen(PORT,()=>{
    console.log(`Server is running on ${PORT}`);
    
})