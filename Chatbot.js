import React, { useState, useRef, useEffect } from "react";
import { Sun, Moon, User, Bot, Code, Cpu, MessageSquare } from "lucide-react";
import axios from "axios";


const Chatbot = () => {
  const [messages, setMessages] = useState([
    {
      type: "bot",
      text: "Hi there! 👋 I'm CodeBuddy, your coding assistant. I can help with Java, HTML, CSS, and general programming questions. What would you like to know today?"
    }
  ]);
  const [input, setInput] = useState("");
  const [isDark, setIsDark] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messageEndRef = useRef(null);

  // Predefined questions for quick access
  const quickQuestions = [
    "What are Java data types?",
    "How to center a div in CSS?",
    "Explain HTML semantic tags",
    "What is Java polymorphism?",
    "How to make a responsive layout?"
  ];

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMsg = { type: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    try {
      // Placeholder for greeting logic (from previous versions if applicable)
      const isGreeting = (text) => {
        const greetings = ["hi", "hello", "hey", "greetings", "good morning", "good afternoon", "good evening"];
        return greetings.some(greet => text.toLowerCase().includes(greet));
      };

      const getGreetingResponse = (text) => {
        const greetings = [
          "Hello! 👋 How can I help you with Java, HTML, or CSS today?",
          "Hi there! 😊 Ready to code? What's your question?",
          "Greetings! What programming topic can I help you with?",
          "Hey coder! 💻 What would you like to learn today?"
        ];
        return greetings[Math.floor(Math.random() * greetings.length)];
      };

      // Placeholder for common answer logic (from previous versions if applicable)
      const getCommonAnswer = (question) => {
        const q = question.toLowerCase();

        // Java answers
        if (q.includes("java data type")) {
          return `Java has two data type categories:\n\n1. Primitive: byte, short, int, long, float, double, boolean, char\n2. Reference: Objects, Arrays, Strings\n\nPrimitives store values directly, while references store memory addresses.`;
        }
        if (q.includes("polymorphism")) {
          return `Polymorphism in Java allows objects to take many forms:\n\n- Compile-time (Method Overloading)\n- Runtime (Method Overriding)\n\nExample:\n\n\`\`\`java\nclass Animal {\n  void sound() { System.out.println("Animal sound"); }\n}\n\nclass Dog extends Animal {\n  void sound() { System.out.println("Bark"); } // Overriding\n}\n\`\`\``;
        }

        // HTML answers
        if (q.includes("html semantic")) {
          return `Semantic HTML tags clearly describe their meaning:\n\n- <header> - Introductory content\n- <nav> - Navigation links\n- <main> - Main content\n- <article> - Self-contained content\n- <section> - Thematic grouping\n- <footer> - Footer content\n\nThey improve accessibility and SEO.`;
        }

        // CSS answers
        if (q.includes("center a div")) {
          return `To center a div:\n\n\`\`\`css\n.container {\n  display: flex;\n  justify-content: center; /* horizontal */\n  align-items: center;    /* vertical */\n  height: 100vh;          /* full viewport height */\n}\n\`\`\`\n\nOr with grid:\n\n\`\`\`css\n.container {\n  display: grid;\n  place-items: center;\n  height: 100vh;\n}\n\`\`\``;
        }
        if (q.includes("responsive layout")) {
          return `Key techniques for responsive layouts:\n\n1. Use relative units (%, rem, em, vh, vw)\n2. CSS Flexbox/Grid for flexible layouts\n3. Media queries:\n\n\`\`\`css\n@media (max-width: 768px) {\n  /* Mobile styles */\n}\n\`\`\`\n4. Mobile-first approach\n5. Responsive images (max-width: 100%)`;
        }

        return null;
      };

      if (isGreeting(input)) {
        setTimeout(() => {
          const greetingResponse = getGreetingResponse(input);
          const botMsg = { type: "bot", text: greetingResponse };
          setMessages((prev) => [...prev, botMsg]);
          setIsTyping(false);
        }, 800);
        return;
      }

      const commonAnswer = getCommonAnswer(input);
      if (commonAnswer) {
        setTimeout(() => {
          const botMsg = { type: "bot", text: commonAnswer };
          setMessages((prev) => [...prev, botMsg]);
          setIsTyping(false);
        }, 1000);
        return;
      }

      // 🧠 Use OpenRouter API
      const response = await fetch("Enter your api key", {
        method: "POST",
        headers: {
          "Authorization": "Bearer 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",
          "Content-Type": "application/json",
          "HTTP-Referer": "http://localhost:3000", // Update this to your actual URL if hosted
          "X-Title": "CodeBuddy"
        },
        body: JSON.stringify({
          model: "deepseek/deepseek-r1:free",
          messages: [
            { role: "system", content: "You are CodeBuddy, a helpful coding assistant for HTML, CSS, and Java learners. Only answer programming questions. If the question is not related to programming, politely reject it." },
            { role: "user", content: input }
          ]
        })
      });

      const data = await response.json();
      const botReply = data?.choices?.[0]?.message?.content || "I couldn't find a good answer. Please try rephrasing.";

      const botMsg = { type: "bot", text: botReply };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error("Error calling OpenRouter API:", err);
      setMessages((prev) => [
        ...prev,
        { type: "bot", text: "Sorry, I'm having trouble connecting to OpenRouter. Please try again later." },
      ]);
    } finally {
      setIsTyping(false);
    }
  };


  const handleQuickQuestion = (question) => {
    setInput(question);
  };

  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Function to navigate back to the dashboard
  const navigateToDashboard = () => {
    // Assuming your dashboard route is '/' or '/dashboard'
    // You might need to adjust this based on your actual routing setup
    window.location.href = '/dashboard'; 
  };

  return (
    // Main container for the entire page layout, similar to AdminCourseManagement
    <div 
        style={{
            display: "flex",
            flexDirection: "column",
            minHeight: "100vh",
            backgroundColor: isDark ? "#121212" : "#f0f8ff", // Background matches the chatbot's outer div
            fontFamily: "'Poppins', sans-serif", // Font matches the chatbot's outer div
            color: isDark ? "#fff" : "#000", // Color matches the chatbot's outer div
            transition: "all 0.3s ease", // Transition matches the chatbot's outer div
            padding: "1rem", // Add some padding around the chatbot for spacing
            boxSizing: "border-box", // Include padding in element's total width and height
            justifyContent: "center", // Center horizontally
            alignItems: "center",     // Center vertically
        }}
    >
          {/* Original chatbot container */}
          <div
            style={{
              width: "90%",
              maxWidth: "900px",
              height: "90vh",
              background: isDark ? "#1f1f1f" : "#ffffff",
              borderRadius: "20px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
              display: "flex",
              flexDirection: "column",
              padding: "2rem",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <header
              style={{
                fontSize: "1.8rem",
                fontWeight: "bold",
                textAlign: "center",
                marginBottom: "1.5rem",
                display: "flex",
                justifyContent: "space-between", // Distribute items
                alignItems: "center",
                gap: "0.5rem",
                color: isDark ? "#4cc9f0" : "#4361ee",
              }}
            >
              {/* Back to Dashboard Button */}
              <button
                onClick={navigateToDashboard}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: isDark ? "#a2d2ff" : "#4361ee",
                  fontSize: "1rem",
                  fontWeight: "bold",
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  padding: "8px 12px",
                  borderRadius: "8px",
                  transition: "background-color 0.2s, color 0.2s",
                  zIndex: 10, // Ensure it's above other elements
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = isDark ? "#333" : "#e0e0e0"}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "transparent"}
              >
                <i className="fas fa-arrow-left"></i> Back to Dashboard
              </button>

              {/* Chatbot Title */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Bot size={30} /> CodeBuddy – Your Coding Assistant
              </div>

              {/* Theme Toggle */}
              <button
                onClick={() => setIsDark(!isDark)}
                style={{
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "1.5rem",
                  color: isDark ? "#ffd166" : "#333",
                }}
              >
                {isDark ? <Sun /> : <Moon />}
              </button>
            </header>

            {/* Quick Questions */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "0.5rem",
                marginBottom: "1rem",
              }}
            >
              {quickQuestions.map((question, idx) => (
                <button
                  key={idx}
                  onClick={() => handleQuickQuestion(question)}
                  style={{
                    padding: "8px 12px",
                    background: isDark ? "#3a3a3a" : "#f0f0f0",
                    border: "none",
                    borderRadius: "20px",
                    cursor: "pointer",
                    fontSize: "0.8rem",
                    color: isDark ? "#fff" : "#333",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.3rem",
                  }}
                >
                  <MessageSquare size={14} /> {question}
                </button>
              ))}
            </div>

            {/* Chat Messages */}
            <div
              style={{
                flex: 1,
                overflowY: "auto",
                padding: "1rem",
                background: isDark ? "#2a2a2a" : "#f9f9f9",
                borderRadius: "15px",
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
              }}
            >
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  style={{
                    alignSelf: msg.type === "user" ? "flex-end" : "flex-start",
                    backgroundColor: msg.type === "user"
                      ? (isDark ? "#3d5a80" : "#4361ee")
                      : (isDark ? "#4a4e69" : "#f8f9fa"),
                    color: msg.type === "user" ? "#fff" : (isDark ? "#fff" : "#333"),
                    padding: "12px 16px",
                    borderRadius: "20px",
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "0.8rem",
                    maxWidth: "85%",
                    lineHeight: "1.5",
                    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                    whiteSpace: "pre-wrap",
                  }}
                >
                  <div style={{ marginTop: "2px" }}>
                    {msg.type === "user" ?
                      <User size={18} color={isDark ? "#a2d2ff" : "#fff"} /> :
                      <Bot size={18} color={isDark ? "#caffbf" : "#4361ee"} />}
                  </div>
                  <div>{msg.text}</div>
                </div>
              ))}
              {isTyping && (
                <div
                  style={{
                    alignSelf: "flex-start",
                    backgroundColor: isDark ? "#4a4e69" : "#f8f9fa",
                    color: isDark ? "#fff" : "#333",
                    padding: "12px 16px",
                    borderRadius: "20px",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.8rem",
                    maxWidth: "85%",
                  }}
                >
                  <Bot size={18} color={isDark ? "#caffbf" : "#4361ee"} />
                  <div style={{ display: "flex", gap: "0.3rem" }}>
                    <div style={{
                      width: "8px",
                      height: "8px",
                      background: isDark ? "#caffbf" : "#4361ee",
                      borderRadius: "50%",
                      animation: "bounce 1s infinite",
                      animationDelay: "0s"
                    }}></div>
                    <div style={{
                      width: "8px",
                      height: "8px",
                      background: isDark ? "#caffbf" : "#4361ee",
                      borderRadius: "50%",
                      animation: "bounce 1s infinite",
                      animationDelay: "0.2s"
                    }}></div>
                    <div style={{
                      width: "8px",
                      height: "8px",
                      background: isDark ? "#caffbf" : "#4361ee",
                      borderRadius: "50%",
                      animation: "bounce 1s infinite",
                      animationDelay: "0.4s"
                    }}></div>
                  </div>
                </div>
              )}
              <div ref={messageEndRef} />
            </div>

            {/* Input Area */}
            <div
              style={{
                display: "flex",
                marginTop: "1rem",
                alignItems: "center",
                gap: "0.5rem",
              }}
            >
              <input
                type="text"
                placeholder="Ask me about Java, HTML, CSS..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                style={{
                  flex: 1,
                  padding: "12px 16px",
                  fontSize: "1rem",
                  borderRadius: "25px",
                  border: `1px solid ${isDark ? "#444" : "#ddd"}`,
                  outline: "none",
                  backgroundColor: isDark ? "#333" : "#fff",
                  color: isDark ? "#fff" : "#000",
                }}
              />
              <button
                onClick={handleSend}
                disabled={isTyping}
                style={{
                  padding: "12px 16px",
                  backgroundColor: isTyping ? (isDark ? "#3a3a3a" : "#ccc") : "#4361ee",
                  color: "white",
                  border: "none",
                  borderRadius: "25px",
                  fontSize: "1rem",
                  cursor: isTyping ? "not-allowed" : "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.3rem",
                  transition: "all 0.2s ease",
                }}
              >
                {isTyping ? "..." : "Send"}
              </button>
            </div>
          </div>

          {/* Animation styles */}
          <style>{`
            @keyframes bounce {
              0%, 100% { transform: translateY(0); }
              50% { transform: translateY(-5px); }
            }
          `}</style>
    </div>
  );
};

export default Chatbot;
