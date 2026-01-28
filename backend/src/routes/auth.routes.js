const express = require("express");
const { register, login, user, logout } = require("../controllers/auth.controllers");
const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/user", user);
router.get("/logout", logout);

module.exports = router;