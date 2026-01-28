const express = require("express");
const router = express.Router();
const { authUser } = require("../middlewares/auth.middleware");
const {
  createChat,
  getChat,
  getMessages,
} = require("../controllers/chat.controllers");

router.post("/", authUser, createChat);
router.get("/", authUser, getChat);
router.get("/messages/:chatId", authUser, getMessages);

module.exports = router;
