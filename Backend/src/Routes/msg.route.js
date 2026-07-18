import express from "express"

const Router = express.Router()

Router.get("/send",(req,res)=>{
    res.send("messages send")
})

export default Router