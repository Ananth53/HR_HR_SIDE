import React, { useState, useRef, useEffect } from "react";
import {
  Box,
  Container,
  Typography,
  Card,
  TextField,
  Button,
  Avatar,
  Paper,
  IconButton,
} from "@mui/material";
import {
  ArrowBack as ArrowBackIcon,
  Send as SendIcon,
  Psychology as PsychologyIcon,
  Person as PersonIcon,
} from "@mui/icons-material";
import { useLocation, useNavigate } from "react-router-dom";

// === Subcomponents ===

// Header component
const Header = ({ onBack }) => (
  <Box display="flex" alignItems="center" mb={3}>
    <IconButton
      onClick={onBack}
      sx={{
        backgroundColor: "white",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        "&:hover": { backgroundColor: "#f0f0f0" },
        mr: 2,
      }}
    >
      <ArrowBackIcon />
    </IconButton>
    <Box>
      <Typography variant="h4" fontWeight={800} color="#2d3748" sx={{ textShadow: "0 2px 4px rgba(0,0,0,0.1)" }}>
        AI Interview
      </Typography>
      <Typography variant="body2" color="#718096" sx={{ fontStyle: "italic" }}>
        Real-time conversation with AI interviewer
      </Typography>
    </Box>
  </Box>
);

// Candidate info card
const CandidateCard = ({ candidate }) => (
  <Paper
    elevation={0}
    sx={{
      p: 3,
      mb: 4,
      display: "flex",
      alignItems: "center",
      borderRadius: 4,
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      color: "white",
      boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
      position: "relative",
      overflow: "hidden",
      "&::before": {
        content: '""',
        position: "absolute",
        top: 0,
        right: 0,
        width: "120px",
        height: "120px",
        background: "rgba(255,255,255,0.1)",
        borderRadius: "50%",
        transform: "translate(30px, -30px)",
      },
    }}
  >
    <Avatar
      sx={{
        width: 70,
        height: 70,
        mr: 3,
        border: "3px solid rgba(255,255,255,0.3)",
        boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
      }}
    >
      {candidate?.name?.[0]}
    </Avatar>
    <Box sx={{ position: "relative", zIndex: 1, flex: 1 }}>
      <Typography variant="h5" fontWeight={700} sx={{ textShadow: "0 2px 4px rgba(0,0,0,0.2)" }}>
        {candidate?.name}
      </Typography>
      <Typography variant="body1" sx={{ opacity: 0.9, mt: 0.5 }}>
        {candidate?.email}
      </Typography>
      <Typography variant="body2" sx={{ opacity: 0.8, mt: 1 }}>
        {candidate?.details}
      </Typography>
    </Box>
  </Paper>
);

// Individual chat message
const MessageBubble = ({ msg }) => {
  const isAI = msg.sender === "AI";
  return (
    <Box 
      display="flex" 
      justifyContent={isAI ? "flex-start" : "flex-end"} 
      mb={3}
      sx={{ width: "100%" }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "flex-start",
          maxWidth: { xs: "90%", sm: "80%" },
          flexDirection: isAI ? "row" : "row-reverse",
        }}
      >
        <Avatar
          sx={{
            width: 36,
            height: 36,
            mx: 1.5,
            bgcolor: isAI ? "#4f46e5" : "#10b981",
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
          }}
        >
          {isAI ? <PsychologyIcon /> : <PersonIcon />}
        </Avatar>
        <Box
          sx={{
            bgcolor: isAI ? "white" : "#4f46e5",
            color: isAI ? "#2d3748" : "white",
            px: 3,
            py: 2,
            borderRadius: 4,
            boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
            border: isAI ? "1px solid #e2e8f0" : "none",
            position: "relative",
            maxWidth: "100%",
            wordBreak: "break-word",
            "&::before": isAI
              ? {
                  content: '""',
                  position: "absolute",
                  left: "-8px",
                  top: "12px",
                  width: 0,
                  height: 0,
                  borderTop: "8px solid transparent",
                  borderBottom: "8px solid transparent",
                  borderRight: "8px solid white",
                }
              : {
                  content: '""',
                  position: "absolute",
                  right: "-8px",
                  top: "12px",
                  width: 0,
                  height: 0,
                  borderTop: "8px solid transparent",
                  borderBottom: "8px solid transparent",
                  borderLeft: "8px solid #4f46e5",
                },
          }}
        >
          <Typography variant="body2" sx={{ lineHeight: 1.6 }}>
            {msg.text}
          </Typography>
          <Typography
            variant="caption"
            sx={{ 
              display: "block", 
              mt: 1, 
              opacity: 0.7, 
              textAlign: isAI ? "left" : "right" 
            }}
          >
            {isAI ? "AI Interviewer" : "You"}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

// Chat input box
const ChatInput = ({ newMessage, setNewMessage, handleSendMessage }) => (
  <Box
    display="flex"
    gap={2}
    mt={3}
    sx={{
      backgroundColor: "white",
      p: 3,
      borderRadius: 4,
      boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
      border: "1px solid #e2e8f0",
    }}
  >
    <TextField
      fullWidth
      multiline
      maxRows={3}
      placeholder="Type your response here... (Press Enter to send)"
      value={newMessage}
      onChange={(e) => setNewMessage(e.target.value)}
      onKeyPress={(e) => {
        if (e.key === "Enter" && !e.shiftKey) {
          e.preventDefault();
          handleSendMessage();
        }
      }}
      sx={{
        "& .MuiOutlinedInput-root": {
          borderRadius: 3,
          "& fieldset": { borderColor: "#e2e8f0" },
          "&:hover fieldset": { borderColor: "#4f46e5" },
          "&.Mui-focused fieldset": { borderColor: "#4f46e5" },
        },
      }}
    />
    <IconButton
      onClick={handleSendMessage}
      disabled={!newMessage.trim()}
      sx={{
        background: newMessage.trim()
          ? "linear-gradient(135deg, #4f46e5, #7c3aed)"
          : "#e2e8f0",
        color: "white",
        width: 56,
        height: 56,
        borderRadius: 3,
        alignSelf: "flex-end",
        "&:hover": {
          background: newMessage.trim()
            ? "linear-gradient(135deg, #4338ca, #6d28d9)"
            : "#e2e8f0",
          transform: "translateY(-2px)",
          boxShadow: "0 6px 15px rgba(79, 70, 229, 0.3)",
        },
        transition: "all 0.2s ease",
      }}
    >
      <SendIcon />
    </IconButton>
  </Box>
);

// === Main Component ===
const InterviewChat = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const candidate = state?.candidate;

  const [chatMessages, setChatMessages] = useState([
    {
      sender: "AI",
      text: "Hello! Welcome to your AI interview. How are you feeling about this opportunity?",
    },
  ]);
  const [newMessage, setNewMessage] = useState("");
  const chatEndRef = useRef(null);

  const aiResponses = [
    "That's interesting! Could you tell me more about your experience with that?",
    "Great answer! Let me ask you about your technical background...",
    "Thanks for sharing that. Now, could you describe a challenging project you've worked on?",
    "I appreciate your perspective. What would you say is your greatest strength in this field?",
    "That's helpful context. How do you approach problem-solving in team environments?",
    "Interesting! What technologies are you most excited about right now?",
  ];

  const getAIResponse = () =>
    aiResponses[Math.floor(Math.random() * aiResponses.length)];

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    setChatMessages((prev) => [...prev, { sender: "Candidate", text: newMessage }]);
    setNewMessage("");

    setTimeout(() => {
      setChatMessages((prev) => [...prev, { sender: "AI", text: getAIResponse() }]);
    }, 1000);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  return (
    <Container
      maxWidth="md"
      sx={{
        py: 4,
        background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
        minHeight: "100vh",
      }}
    >
      <Header onBack={() => navigate("/interview")} />
      
      <CandidateCard candidate={candidate} />

      {/* Chat Window */}
      <Card
        elevation={0}
        sx={{
          p: 0,
          borderRadius: 4,
          height: { xs: 450, sm: 500 },
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          background: "white",
          boxShadow: "0 15px 35px rgba(0,0,0,0.1)",
        }}
      >
        {/* Chat Header */}
        <Box
          sx={{
            p: 2,
            background: "linear-gradient(135deg, #74ebd5 0%, #9face6 100%)",
            color: "white",
            textAlign: "center",
          }}
        >
          <Typography variant="h6" fontWeight={600}>
            Interview in Progress
          </Typography>
          <Typography variant="caption">
            AI is analyzing your responses in real-time
          </Typography>
        </Box>

        {/* Messages */}
        <Box
          sx={{
            p: { xs: 2, sm: 3 },
            flexGrow: 1,
            overflowY: "auto",
            background: "linear-gradient(180deg, #f8f9fa 0%, #e9ecef 100%)",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {chatMessages.map((msg, index) => (
            <MessageBubble key={index} msg={msg} />
          ))}
          <div ref={chatEndRef} />
        </Box>
      </Card>

      <ChatInput
        newMessage={newMessage}
        setNewMessage={setNewMessage}
        handleSendMessage={handleSendMessage}
      />

      {/* End Interview */}
      <Box textAlign="center" mt={4}>
        <Button
          variant="contained"
          size="large"
          sx={{
            borderRadius: 3,
            px: 6,
            py: 1.5,
            background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
            boxShadow: "0 6px 15px rgba(16, 185, 129, 0.3)",
            fontWeight: 600,
            fontSize: "1rem",
            "&:hover": {
              transform: "translateY(-2px)",
              boxShadow: "0 8px 20px rgba(16, 185, 129, 0.4)",
            },
            transition: "all 0.2s ease",
          }}
          onClick={() =>
            navigate(`/interview/summary/${candidate?.id}`, { state: { candidate } })
          }
        >
          Complete Interview
        </Button>
        <Typography variant="caption" display="block" mt={1} color="#718096">
          You can end the interview at any time to view your summary
        </Typography>
      </Box>
    </Container>
  );
};

export default InterviewChat;