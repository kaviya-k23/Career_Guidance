import React, { useEffect, useRef, useState } from "react";
import { Container, Row, Col, Form, Button, Badge } from "react-bootstrap";
import api from "../../api/axios";
import UserNav from "../../components/UserNav";
import Footer from "../../components/Footer";

function ChatGPT() {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hello! I'm your AI assistant. How can I help you?" }
  ]);
  const [input, setInput] = useState("");
  const chatEndRef = useRef(null);
  const recognitionRef = useRef(null);

  /* ---------------- AUTO SCROLL ---------------- */
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  /* ---------------- MIC SETUP (ONCE) ---------------- */
  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      console.warn("Speech recognition not supported");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript;
      setInput(text);
    };

    recognition.onerror = (event) => {
      console.error("Mic error:", event.error);
      alert("Microphone permission denied or not working");
    };

    recognitionRef.current = recognition;
  }, []);

  /* ---------------- SEND MESSAGE ---------------- */
  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    try {
      const res = await api.post("/api/chat/gpt", { query: userMsg.text });

      const botMsg = {
        sender: "bot",
        text: res.data.text
      };

      setMessages((prev) => [...prev, botMsg]);

      // 🔊 PLAY AUDIO
      if (res.data.audio) {
        const audio = new Audio(
          res.data.audio + "?t=" + new Date().getTime()
        );
        audio.play().catch(() => console.warn("Audio play blocked"));
      }

    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "Server error. Please try again." }
      ]);
    }
  };

  /* ---------------- START MIC ---------------- */
  const startVoice = () => {
    if (!recognitionRef.current) {
      alert("Voice input not supported in this browser");
      return;
    }

    try {
      recognitionRef.current.start();
    } catch (err) {
      console.warn("Mic already started");
    }
  };

  return (
    <>
      <UserNav />

      {/* HEADER */}
            <div
  className="position-relative d-flex align-items-center justify-content-center"
  style={{
    height: "250px",
    backgroundColor: "#1d2671" // unakku pidicha color change panniko
  }}
>
        <div className="position-absolute top-50 start-50 translate-middle text-center">
          <h1 className="fw-bold text-light">AI Voice Assistant</h1>
        </div>
      </div>

      <Container className="mb-5">
        <Row className="justify-content-center">
          <Col md={8}>
            <div className="shadow-lg rounded-4 overflow-hidden">

              {/* CHAT HEADER */}
              <div className="bg-info text-white px-3 py-2 d-flex justify-content-between">
                <h5 className="m-0">ChatGPT Assistant</h5>
                <Badge bg="light" text="dark">Online</Badge>
              </div>

              {/* CHAT BODY */}
              <div
                style={{
                  height: "450px",
                  overflowY: "auto",
                  background: "#f8f9fa",
                  padding: "15px"
                }}
              >
                {messages.map((msg, i) => (
                  <div
                    key={i}
                    className={`d-flex mb-3 ${
                      msg.sender === "user"
                        ? "justify-content-end"
                        : "justify-content-start"
                    }`}
                  >
                    <div
                      style={{
                        maxWidth: "75%",
                        padding: "12px 16px",
                        borderRadius: "15px",
                        background:
                          msg.sender === "user" ? "#007bff" : "#e9ecef",
                        color: msg.sender === "user" ? "#fff" : "#000"
                      }}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}
                <div ref={chatEndRef} />
              </div>

              {/* CHAT FOOTER */}
              <div className="border-top p-2 bg-light d-flex gap-2">
                <Form.Control
                  placeholder="Type your message..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                />
               
                <Button variant="info" onClick={sendMessage}>Send</Button>
                <Button
                  variant="secondary"
                  onClick={() => setMessages([])}
                >
                  Clear
                </Button>
              </div>

            </div>
          </Col>
        </Row>
      </Container>

      <Footer />
    </>
  );
}

export default ChatGPT;
