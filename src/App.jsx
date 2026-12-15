
import React, { useState, useEffect, useRef } from "react";

export default function App() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hello! 👋 I'm Nova, your mini AI assistant. How can I help you?"
    }
  ]);
  const [typing, setTyping] = useState(false);

  const queue = useRef([]);
  const busy = useRef(false);
  const timer = useRef(null);
  const endRef = useRef(null);
  const id = useRef(1);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  // Bot response
  function getReply(message) {
    const text = message.toLowerCase();

    if (/^(hi|hello|hey|hai)\b/.test(text))
      return "Hey there! 😊 Nice to meet you! How can I help you today?";

    if (text.includes("your name"))
      return "I'm Nova! 🤖 Your friendly mini AI assistant.";

    if (text.includes("how are you"))
      return "I'm doing great! Thanks for asking. How about you? 💜";

    if (text.includes("react"))
      return "React is a JavaScript library used to build interactive websites. It uses components, props and state. ⚛️";

    if (text.includes("javascript"))
      return "JavaScript makes websites interactive. It is used for animations, applications and web development!";

    if (text.includes("html"))
      return "HTML creates the structure of a website using headings, paragraphs, images and buttons.";

    if (text.includes("css"))
      return "CSS is used to style websites with colours, fonts, layouts and animations. 🎨";

    if (text.includes("python"))
      return "Python is a beginner-friendly programming language used in AI, automation, data science and web development. 🐍";

    if (text.includes("project") || text.includes("idea"))
      return "Here are some project ideas! 💡\n\n1. AI Chatbot\n2. Recipe Sharing Website\n3. Student Management System\n4. Smart Attendance System\n5. Personal Portfolio";

    if (text.includes("joke"))
      return "Why do programmers prefer dark mode? 😂 Because light attracts bugs! 🐛";

    if (text.includes("thank"))
      return "You're most welcome! 💖 Happy to help!";

    if (text.includes("bye"))
      return "Goodbye! 👋 Have a wonderful day!";

    if (text.includes("help"))
      return "Of course! 😊 I can help with basic programming, project ideas and general conversations. Ask me anything!";

    if (text.includes("motivation"))
      return "Believe in yourself! Every expert was once a beginner. Keep learning and never give up! 🌟";

    if (text.includes("time"))
      return "Current time: " + new Date().toLocaleTimeString();

    if (text.includes("date"))
      return "Today's date: " + new Date().toLocaleDateString();

    if (text.endsWith("?"))
      return "That's an interesting question! 😊 I'm a demo assistant, so I have limited built-in knowledge. Ask me about programming, projects or general topics!";

    return "I understand! 😊 Tell me more. I'm listening!";
  }

  // Queue processor: one small step at a time
  function processNext() {
    if (busy.current || queue.current.length === 0) return;

    busy.current = true;
    setTyping(true);

    const userText = queue.current.shift();
    const reply = getReply(userText);
    const botId = id.current++;

    setMessages(prev => [
      ...prev,
      { id: botId, sender: "bot", text: "" }
    ]);

    let index = 0;

    function typeNext() {
      if (index < reply.length) {
        index += 1;

        const currentText = reply.slice(0, index);

        setMessages(prev =>
          prev.map(msg =>
            msg.id === botId
              ? { ...msg, text: currentText }
              : msg
          )
        );

        timer.current = setTimeout(typeNext, 20);
      } else {
        busy.current = false;

        if (queue.current.length > 0) {
          timer.current = setTimeout(processNext, 300);
        } else {
          setTyping(false);
        }
      }
    }

    typeNext();
  }

  // Send message
  function sendMessage() {
    const text = input.trim();

    if (!text) return;

    if (text.length > 2000) {
      alert("Please enter a message below 2000 characters.");
      return;
    }

    setMessages(prev => [
      ...prev,
      {
        id: id.current++,
        sender: "user",
        text: text
      }
    ]);

    queue.current.push(text);
    setInput("");

    processNext();
  }

  // Clear chat
  function clearChat() {
    clearTimeout(timer.current);

    queue.current = [];
    busy.current = false;
    setTyping(false);

    setMessages([
      {
        id: id.current++,
        sender: "bot",
        text: "Chat cleared! ✨ Hello again! How can I help you?"
      }
    ]);
  }

  return (
    <div className="app">

      <style>{`
        * { box-sizing: border-box; }

        body {
          margin: 0;
          font-family: Arial, sans-serif;
        }

        .app {
          min-height: 100vh;
          background: linear-gradient(135deg,#ddd6fe,#fce7f3);
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .welcome {
          text-align: center;
          color: #4338ca;
          padding: 20px;
        }

        .chat-button {
          position: fixed;
          bottom: 25px;
          right: 25px;
          width: 65px;
          height: 65px;
          border: none;
          border-radius: 50%;
          background: linear-gradient(135deg,#6366f1,#9333ea);
          color: white;
          font-size: 28px;
          cursor: pointer;
          box-shadow: 0 5px 20px #6366f188;
          z-index: 10;
        }

        .chat-window {
          position: fixed;
          bottom: 105px;
          right: 25px;
          width: 350px;
          height: 460px;
          background: white;
          border-radius: 20px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          box-shadow: 0 10px 40px #0003;
          animation: appear .25s ease;
          z-index: 9;
        }

        @keyframes appear {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .header {
          padding: 17px;
          background: linear-gradient(120deg,#6366f1,#9333ea);
          color: white;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .header h3 { margin: 0 0 5px; }
        .header small { font-size: 11px; }

        .header button {
          border: none;
          background: transparent;
          color: white;
          font-size: 24px;
          cursor: pointer;
        }

        .messages {
          flex: 1;
          min-height: 0;
          overflow-y: auto;
          padding: 15px;
          background: #f8f7ff;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .message {
          max-width: 85%;
          padding: 11px 14px;
          border-radius: 15px;
          font-size: 13px;
          line-height: 1.6;
          white-space: pre-wrap;
          overflow-wrap: anywhere;
        }

        .bot {
          align-self: flex-start;
          background: white;
          color: #333;
          box-shadow: 0 2px 8px #0001;
        }

        .user {
          align-self: flex-end;
          background: #6366f1;
          color: white;
        }

        .typing {
          font-size: 12px;
          color: #888;
          padding: 5px;
        }

        .input-area {
          display: flex;
          gap: 8px;
          padding: 12px;
          border-top: 1px solid #eee;
        }

        .input-area textarea {
          flex: 1;
          min-width: 0;
          height: 42px;
          resize: none;
          border: 1px solid #ddd;
          border-radius: 20px;
          padding: 11px;
          outline: none;
          font-family: Arial;
        }

        .input-area button {
          width: 43px;
          height: 43px;
          border: none;
          border-radius: 50%;
          background: #6366f1;
          color: white;
          font-size: 19px;
          cursor: pointer;
        }

        @media(max-width: 450px) {
          .chat-window {
            width: calc(100% - 20px);
            right: 10px;
            bottom: 90px;
            height: 70vh;
          }
        }
      `}</style>

      <div className="welcome">
        <h1>Welcome to Nova AI ✨</h1>
        <p>Your mini assistant is ready!</p>
        <p>Click the chat button below to start.</p>
      </div>

      {open && (
        <div className="chat-window">

          <div className="header">
            <div>
              <h3>🤖 Nova Assistant</h3>
              <small>● Online | Ready to help</small>
            </div>

            <div>
              <button onClick={clearChat}>↻</button>
              <button onClick={() => setOpen(false)}>×</button>
            </div>
          </div>

          <div className="messages">
            {messages.map(msg => (
              <div
                key={msg.id}
                className={`message ${msg.sender}`}
              >
                {msg.text}
              </div>
            ))}

            {typing && (
              <div className="typing">
                Nova is typing...
              </div>
            )}

            <div ref={endRef} />
          </div>

          <div className="input-area">
            <textarea
              placeholder="Ask me anything..."
              value={input}
              maxLength={2000}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage();
                }
              }}
            />

            <button onClick={sendMessage} disabled={!input.trim()}>
              ➤
            </button>
          </div>

        </div>
      )}

      <button
        className="chat-button"
        onClick={() => setOpen(prev => !prev)}
      >
        {open ? "×" : "💬"}
      </button>

    </div>
  );
}
