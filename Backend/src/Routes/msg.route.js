import express from "express"
import {
  getAllContacts,
  getChatPartners,
  getMessagesByUserId,
  sendMessage,
} from "../controllers/message.controller.js";
import { protectRoute } from "../middlewere/auth.middlewere.js";
import { arcjetProtection } from "../middlewere/arcjet.middleware.js";
const router = express.Router()

router.use(arcjetProtection, protectRoute);

router.get("/contacts", getAllContacts);//all contact
router.get("/chats", getChatPartners);//chatpartener
router.get("/:id", getMessagesByUserId);//chatmsg nikalo
router.post("/send/:id", sendMessage);//msg bhejo

export default router