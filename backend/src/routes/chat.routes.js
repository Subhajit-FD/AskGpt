const express = require("express");
const router = express.Router();
const { authUser } = require("../middlewares/auth.middleware");
const {
  createChat,
  getChat,
  getMessages,
  deleteChat,
} = require("../controllers/chat.controllers");

router.post("/", authUser, createChat);
router.get("/", authUser, getChat);
router.get("/messages/:chatId", authUser, getMessages);
router.delete("/:chatId", authUser, deleteChat);

module.exports = router;
