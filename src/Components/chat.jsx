import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
const Chat = () => {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const navigate=useNavigate()
 // chat.jsx - FIXED
const sendMessage = async () => {
  try {
    const res = await axios.post("http://localhost:3000/chat", { message },{withCredentials:true});

    setMessages((prev) => [
      ...prev,
      { role: "user", text: message },
      // ✅ use res.data.message, not res.data.reply
      { role: "ai", text: res.data.message || res.data.error },
    ]);

    setMessage("");
   if (res.data.message === "Task added successfully" || "all list found succesfully") {
  navigate("/home/list");
}
  } catch (err) {
    console.error("Error:", err.response?.data || err.message);
  }
};
// const sendMessage = async () => {
//   try {
//     const res = await axios.get("http://localhost:3000/chat/get", {params:{message}, withCredentials:true});

//     setMessages((prev) => [
//       ...prev,
//       { role: "user", text: message },
//       // ✅ use res.data.message, not res.data.reply
//       { role: "ai", text: res.data.message || res.data.error },
//     ]);

//     setMessage("");
//     navigate
//   } catch (err) {
//     console.error("Error:", err.response?.data || err.message);
//   }
// };
  return (
    <> <p className="text-3xl">Type here and AI will add the task or get list himself</p>
    <div style={{ padding: 20 }}>
      <div>
        {messages.map((m, i) => (
          <div key={i}>
            <b>{m.role}:</b> {m.text}
          </div>
        ))}
      </div>

      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type message..."
      />

      <button onClick={sendMessage}>Send</button>
    </div>
    </>
  );
};

export default Chat;