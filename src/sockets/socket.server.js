const { Server } = require("socket.io");

const initSocketServer = (server) => {
    const io = new Server(server);
    io.on("connection", (socket) => {
        console.log("a user connected",socket.id);
    });
};

module.exports = initSocketServer;
