const chatModel = require("../models/chat.model");

const createChat = async (req, res) => {
  try {
    const { title } = req.body;
    const user = req.user;
    const chat = await chatModel.create({ title, user: user._id });
    res.status(201).json({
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

const getChat = async (req, res) => {
  try {
    const user = req.user;
    const chats = await chatModel.find({ user: user._id });
    res.status(200).json({
      message: "Chat fetched successfully",
      chats,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const messageModel = require("../models/message.model");

const getMessages = async (req, res) => {
  try {
    const { chatId } = req.params;
    const messages = await messageModel.find({ chat: chatId });
    res.status(200).json({
      message: "Messages fetched successfully",
      messages,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteChat = async (req, res) => {
  try {
    const { chatId } = req.params;
    const deletedChat = await chatModel.findOneAndDelete({
      _id: chatId,
      user: req.user._id,
    });

    if (!deletedChat) {
      return res
        .status(404)
        .json({ message: "Chat not found or unauthorized" });
    }

    await messageModel.deleteMany({ chat: chatId });

    res.status(200).json({
      message: "Chat deleted successfully",
      chatId: deletedChat._id,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { createChat, getChat, getMessages, deleteChat };
