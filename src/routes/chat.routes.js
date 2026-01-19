const express = require("express");
const router = express.Router();
const { authUser } = require("../middlewares/auth.middleware");
const { createChat } = require("../controllers/chat.controllers");

router.post("/", authUser,createChat);

module.exports = router;