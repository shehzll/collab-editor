import React, { useState, useEffect } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

function Editor() {
  const [text, setText] = useState("");

  // Receive real-time updates
  useEffect(() => {
    socket.on("receive-changes", (data) => {
      setText(data);
    });
  }, []);

  // Send updates
  const handleChange = (e) => {
    const value = e.target.value;
    setText(value);
    socket.emit("send-changes", value);
  };

  // ✅ Auto-save every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      socket.emit("save-document", text);
    }, 2000);

    return () => clearInterval(interval);
  }, [text]);

  return (
    <div style={{ width: "80%", margin: "50px auto" }}>
      <h2>Real-Time Collaborative Editor</h2>

      <textarea
        value={text}
        onChange={handleChange}
        rows="15"
        style={{ width: "100%", fontSize: "16px" }}
      />
    </div>
  );
}

export default Editor;

