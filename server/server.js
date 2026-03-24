const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");
const mongoose = require("mongoose");
const Document = require("./models/Document");

// ✅ MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/editor")

.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
  }
});

// ✅ Socket Connection
io.on("connection", (socket) => {
  console.log("User connected");

  // Real-time typing
  socket.on("send-changes", (data) => {
    socket.broadcast.emit("receive-changes", data);
  });

  // ✅ Save document to MongoDB
  socket.on("save-document", async (data) => {
    try {
      await Document.create({ content: data });
      console.log("Document Saved");
    } catch (err) {
      console.log(err);
    }
  });

});

server.listen(5000, () => {
  console.log("Server running on port 5000");
});


