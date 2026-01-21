const { Server } = require("socket.io");
const cookie = require("cookie");
const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");
const { generateResponse } = require("../services/ai.service");
const messageModel = require("../models/message.model");

const initSocketServer = (server) => {
  const io = new Server(server);

  io.use(async (socket, next) => {
    const cookies = cookie.parse(socket.handshake.headers?.cookie || "");
    if (!cookies.token) {
      return next(new Error("Authentication error"));
    }
    try {
      const decoded = jwt.verify(cookies.token, process.env.JWT_SECRET);
      const user = await userModel.findById(decoded.id);
      socket.user = user;
      next();
    } catch (error) {
      return next(new Error("Authentication error"));
    }
  });

  io.on("connection", (socket) => {
    socket.on("ai-message", async (message) => {

      await messageModel.create({
        chat:message.chat,
        user:socket.user._id,
        content:message.content,
        role:"user"
      })

      //For creating short-term ai memory to remmember context of the chat
      const chatHistory = (await messageModel.find({
        chat:message.chat
      }).sort({createdAt:1}).limit(10).lean()).reverse();

      const response = await generateResponse(chatHistory.map((msg)=>{
        return {
          role:msg.role,
          parts:[{text:msg.content}]
        }
      }));

      await messageModel.create({
        chat:message.chat,
        user:socket.user._id,
        content:response,
        role:"model"
      })

      socket.emit("ai-response", {
        content: response,
        chat: message.chat,
      });
    });
  });
};

module.exports = initSocketServer;
