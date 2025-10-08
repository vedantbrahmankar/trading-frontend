// src/components/ChatBot.jsx
// import React, { useState } from "react";
// import axios from "axios";
// import "../styles/main.css";

// const ChatBot = () => {
//   const [open, setOpen] = useState(false);
//   const [message, setMessage] = useState("");
//   const [response, setResponse] = useState("");

//   const handleSubmit = async () => {
//     if (!message.trim()) return;

//     setResponse("Thinking...");

//     try {
//       const res = await axios.post("http://localhost:8080/api/chat/openai", message, {
//         headers: {
//           "Content-Type": "text/plain",
//         },
//       });
//       setResponse(res.data || "No response from chatbot.");
//     } catch (error) {
//       console.error("Chatbot error:", error);
//       setResponse(
//         error?.response?.status === 429
//           ? "Too many requests. Please wait a moment."
//           : "Something went wrong. Try again later."
//       );
//     }

//     setMessage("");
//   };

//   return (
//     <>
//       <button className="chatbot-button" onClick={() => setOpen(!open)}>
//         💬 Chat Bot
//       </button>

//       {open && (
//         <div className="chatbot-container">
//           <h3>Ask me anything!</h3>
//           <input
//             type="text"
//             value={message}
//             onChange={(e) => setMessage(e.target.value)}
//             placeholder="Type your message"
//           />
//           <button onClick={handleSubmit}>Send</button>
//           {response && <p className="chatbot-response">{response}</p>}
//         </div>
//       )}
//     </>
//   );
// };

// export default ChatBot;
// import React, { useState } from "react";
// import axios from "axios";
// import "../styles/main.css";

// const ChatBot = () => {
//   const [open, setOpen] = useState(false);
//   const [message, setMessage] = useState("");
//   const [chatHistory, setChatHistory] = useState([
//     { sender: "bot", text: "Hello! Ask me anything about crypto." }
//   ]);
//   const [loading, setLoading] = useState(false);

//   const handleSubmit = async () => {
//     if (!message.trim()) return;
//     const msg = message.trim();
//     setChatHistory([...chatHistory, { sender: "user", text: msg }]);
//     setMessage("");
//     setLoading(true);

//     try {
//       const res = await axios.post("http://127.0.0.1:5000/chat", { message: msg });
//       setChatHistory(prev => [...prev, { sender: "bot", text: res.data.reply }]);
//     } catch {
//       setChatHistory(prev => [...prev, { sender: "bot", text: "Sorry, I couldn't connect." }]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <>
//       <button className="chatbot-button" onClick={() => setOpen(o => !o)}>
//         💬 Chat Bot
//       </button>
//       {open && (
//         <div className="chatbot-container">
//           <h3>Ask me anything!</h3>
//           <div className="chatbot-window">
//             {chatHistory.map((m, i) => (
//               <div
//                 key={i}
//                 className={`chatbot-message ${m.sender === "bot" ? "bot" : "user"}`}
//               >
//                 {m.text.split("\n").map((line, idx) => <p key={idx}>{line}</p>)}
//               </div>
//             ))}
//             {loading && <div className="chatbot-message bot">Thinking...</div>}
//           </div>
//           <div className="chatbot-input-area">
//             <input
//               type="text"
//               value={message}
//               onChange={e => setMessage(e.target.value)}
//               onKeyDown={e => e.key === "Enter" && handleSubmit()}
//               placeholder="Type your message"
//             />
//             <button onClick={handleSubmit} disabled={loading}>Send</button>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default ChatBot;
import React, { useState } from "react";
import axios from "axios";
import "../styles/main.css";

const ChatBot = () => {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [chatHistory, setChatHistory] = useState([
    { sender: "bot", text: "Hello! Ask me anything about crypto." }
  ]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!message.trim()) return;

    const msg = message.trim();
    setChatHistory(prev => [...prev, { sender: "user", text: msg }]);
    setMessage("");
    setLoading(true);

    try {
      const res = await axios.post("http://127.0.0.1:5000/chat", {
        message: msg,
        session: "guest"
      });

      const botText = res.data.reply || res.data.response || "❓ Unexpected response.";
      setChatHistory(prev => [...prev, { sender: "bot", text: botText }]);
    } catch {
      setChatHistory(prev => [
        ...prev,
        { sender: "bot", text: "❌ Sorry, I couldn't connect." }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button className="chatbot-button" onClick={() => setOpen(o => !o)}>
        💬 Chat Bot
      </button>
      {open && (
        <div className="chatbot-container">
          <h3>Ask me anything!</h3>
          <div className="chatbot-window">
            {chatHistory.map((m, i) => (
              <div
                key={i}
                className={`chatbot-message ${m.sender === "bot" ? "bot" : "user"}`}
              >
                {(m.text || "").split("\n").map((line, idx) => (
                  <p key={idx}>{line}</p>
                ))}
              </div>
            ))}
            {loading && (
              <div className="chatbot-message bot">
                 Thinking...
              </div>
            )}
          </div>
          <div className="chatbot-input-area">
            <input
              type="text"
              value={message}
              onChange={e => setMessage(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleSubmit()}
              placeholder="Type your message"
              // disabled={loading}
            />
            <button onClick={handleSubmit} disabled={loading}>Send</button>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatBot;
