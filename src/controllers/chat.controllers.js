const chatModel = require("../models/chat.model");

const createChat = async (req, res) => {
  try {
    const { title } = req.body;
    const user = req.user;
    const chat = await chatModel.create({ title, user: user._id });
    res
      .status(201)
      .json({
        message: "Chat created successfully",
        chat: {
          _id: chat._id,
          title: chat.title,
          lastActivity: chat.lastActivity,
        },
      });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { createChat };
