const express = require("express");
const {
  register,
  login,
  user,
  logout,
  updateUser,
} = require("../controllers/auth.controllers");
const { authUser } = require("../middlewares/auth.middleware");
const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/user", authUser, user); // Ensure authUser is used if it wasn't before, or just add it for update
router.get("/logout", logout);
router.put("/update", authUser, updateUser);

module.exports = router;
