import { useState, useRef, useEffect } from "react";
import {
  Container,
  Row,
  Col,
  ListGroup,
  Form,
  Button,
  Badge,
} from "react-bootstrap";
import {
  BsTelephone,
  BsCameraVideo,
  BsPaperclip,
  BsSend,
  BsPeopleFill,
} from "react-icons/bs";

import { useTheme } from "../Context/ThemeContext"; // ✅ import theme hook
import "../App.css"; // custom CSS

const ChatPage = () => {
  // ✅ dynamic color from ThemeContext
  const { color, theme } = useTheme();

  const colorMap = {
    blue: "#3b82f6",
    purple: "#8b5cf6",
    green: "#22c55e",
    yellow: "#e2d137ff",
    red: "#ef4444",
    orange: "#f97316",
  };
  const chosenColor = colorMap[color] || "#3b82f6";

  const isDark = theme === "dark"; // ✅ check mode
  const bgMain = isDark ? "bg-dark text-white" : "bg-light text-dark";
  const textPrimary = isDark ? "text-white" : "text-dark";
  const textSecondary = isDark ? "text-white-50" : "text-muted";

  // All chat data stored by user/group
  const [chats, setChats] = useState({
    Alice: [
      { sender: "Alice", text: "Hey, how are you?", time: "10:00 AM" },
      { sender: "Me", text: "I’m good, thanks! You?", time: "10:02 AM" },
    ],
    Bob: [{ sender: "Bob", text: "Yo! Wanna hang out?", time: "11:00 AM" }],
    Group: [
      { sender: "Alice", text: "Hey everyone 👋", time: "9:00 AM" },
      { sender: "Bob", text: "Good morning!", time: "9:02 AM" },
      { sender: "Me", text: "Hi guys!", time: "9:05 AM" },
    ],
  });

  const [activeChat, setActiveChat] = useState("Alice");
  const [newMessage, setNewMessage] = useState("");
  const chatEndRef = useRef(null);

  // Auto-scroll
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chats, activeChat]);

  // Handle send
  const handleSend = () => {
    if (newMessage.trim()) {
      const now = new Date();
      const time = now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });

      setChats((prev) => ({
        ...prev,
        [activeChat]: [
          ...(prev[activeChat] || []),
          { sender: "Me", text: newMessage, time },
        ],
      }));
      setNewMessage("");
    }
  };

  return (
    <Container fluid className={`vh-100 ${bgMain}`}>
      <Row className="h-100">
        {/* Sidebar */}
        <Col
          md={3}
          className="p-3 d-none d-md-block shadow-sm"
          style={{
            background: isDark
              ? `linear-gradient(180deg, ${chosenColor}20, ${chosenColor}40)`
              : `linear-gradient(180deg, ${chosenColor}15, ${chosenColor}30)`,
            borderRight: `3px solid ${chosenColor}`,
          }}
        >
          <h5 className={`mb-3 fw-bold ${textPrimary}`} style={{ color: chosenColor }}>
            Chats
          </h5>
          <Form.Control
            type="text"
            placeholder="Search chats..."
            className="mb-3 rounded-pill"
            style={{
              border: `1px solid ${chosenColor}`,
              background: isDark ? "#222" : "#fff",
              color: isDark ? "#fff" : "#000",
              boxShadow: "none",
            }}
          />
          <ListGroup variant="flush">
            {Object.keys(chats).map((user) => (
              <ListGroup.Item
                key={user}
                action
                active={activeChat === user}
                onClick={() => setActiveChat(user)}
                className="d-flex justify-content-between align-items-center rounded-pill mb-2"
                style={{
                  background: activeChat === user ? chosenColor : "transparent",
                  color: activeChat === user ? "#fff" : chosenColor,
                  border: `1px solid ${chosenColor}`,
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
              >
                {user === "Group" ? (
                  <>
                    <BsPeopleFill
                      className="me-2"
                      style={{
                        color: activeChat === user ? "#fff" : chosenColor,
                      }}
                    />
                    {user}
                  </>
                ) : (
                  user
                )}
                {chats[user].length > 0 && (
                  <Badge
                    pill
                    style={{
                      background: activeChat === user ? "#fff" : chosenColor,
                      color: activeChat === user ? chosenColor : "#fff",
                    }}
                  >
                    {chats[user].length}
                  </Badge>
                )}
              </ListGroup.Item>
            ))}
          </ListGroup>
        </Col>

        {/* Chat Area */}
        <Col md={9} className="d-flex flex-column">
          {/* Header */}
          <div
            className={`d-flex justify-content-between align-items-center border-bottom p-3 shadow-sm sticky-top ${
              isDark ? "bg-black" : "bg-white"
            }`}
          >
            <h6 className="mb-0 fw-bold" style={{ color: chosenColor }}>
              {activeChat}
            </h6>
            {activeChat !== "Group" && (
              <div>
                <Button
                  size="sm"
                  className="me-2"
                  style={{
                    border: `1px solid ${chosenColor}`,
                    color: '#fff',
                    background: "transparent",
                  }}
                >
                  <BsTelephone />
                </Button>
                <Button
                  size="sm"
                  style={{
                    border: `1px solid ${chosenColor}`,
                    color: '#fff',
                    background: "transparent",
                  }}
                >
                  <BsCameraVideo />
                </Button>
              </div>
            )}
          </div>

          {/* Messages */}
          <div
            className="flex-grow-1 overflow-auto p-3"
            style={{
              background: isDark
                ? "linear-gradient(135deg, #111, #222)"
                : "linear-gradient(135deg, #fdfbfb, #ebedee)",
            }}
          >
            {chats[activeChat].map((msg, index) => (
              <div
                key={index}
                className={`d-flex mb-2 ${
                  msg.sender === "Me"
                    ? "justify-content-end"
                    : "justify-content-start"
                }`}
              >
                <div
                  className={`p-3 rounded-4 shadow-sm chat-bubble ${
                    msg.sender === "Me" ? "me-bubble" : "other-bubble"
                  }`}
                  style={{
                    maxWidth: "70%",
                    background: msg.sender === "Me" ? chosenColor : isDark ? "#333" : "#fff",
                    color: msg.sender === "Me" ? "#fff" : chosenColor,
                    border:
                      msg.sender === "Me" ? "none" : `1px solid ${chosenColor}`,
                  }}
                >
                  {activeChat === "Group" && msg.sender !== "Me" && (
                    <small
                      className="fw-bold d-block mb-1"
                      style={{ color: chosenColor }}
                    >
                      {msg.sender}
                    </small>
                  )}
                  <div>{msg.text}</div>
                  <small
                    className="d-block mt-1"
                    style={{
                      fontSize: "0.75rem",
                      color: isDark ? "#aaa" : "#666", // ✅ time text adapts
                    }}
                  >
                    {msg.time}
                  </small>
                </div>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          {/* Input */}
          <div
            className={`border-top p-3 d-flex align-items-center shadow-sm ${
              isDark ? "bg-black" : "bg-white"
            }`}
          >
            <Button
              className="me-2 rounded-circle"
              style={{
                border: `1px solid ${chosenColor}`,
                background: "transparent",
                color: '#fff',
              }}
            >
              <BsPaperclip />
            </Button>
            <Form.Control
              type="text"
              placeholder={`Message ${activeChat}...`}
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              className="me-2 rounded-pill"
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              style={{
                border: `1px solid ${chosenColor}`,
                background: isDark ? "#222" : "#fff",
                color: isDark ? "#fff" : "#000",
              }}
            />
            <Button
              className="rounded-circle"
              onClick={handleSend}
              style={{
                background: chosenColor,
                border: "none",
                color: "#fff",
              }}
            >
              <BsSend />
            </Button>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default ChatPage;
