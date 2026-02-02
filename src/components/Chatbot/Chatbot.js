import React, { useState, useRef, useEffect } from 'react';
import { 
  Box, 
  Paper, 
  TextField, 
  IconButton, 
  Typography, 
  Avatar,
  Slide,
  Fade,
  Zoom,
  CircularProgress
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import PersonIcon from '@mui/icons-material/Person';
import CloseIcon from '@mui/icons-material/Close';

const ChatMessage = ({ message }) => {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: message.isUser ? 'flex-end' : 'flex-start',
        mb: 2
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: 1,
          flexDirection: message.isUser ? 'row-reverse' : 'row',
          maxWidth: '90%'
        }}
      >
        {message.isUser ? (
          <Avatar
            sx={{
              width: 32,
              height: 32,
              bgcolor: 'primary.main'
            }}
          >
            <PersonIcon />
          </Avatar>
        ) : (
          <Box
            component="img"
            src="/images/hyk-robot.png"
            alt="Hayek Robot"
            sx={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              objectFit: 'cover'
            }}
            onError={(e) => {
              console.log('Robot logo failed to load for message');
              e.target.style.display = 'none';
            }}
          />
        )}
        <Box>
          <Typography
            variant="body2"
            sx={{
              backgroundColor: message.isUser ? 'primary.main' : 'grey.200',
              color: message.isUser ? 'black' : 'text.primary',
              p: 1.5,
              borderRadius: 2,
              wordWrap: 'break-word',
              whiteSpace: 'pre-wrap'
            }}
          >
            {message.text}
          </Typography>
          <Typography
            variant="caption"
            sx={{
              display: 'block',
              textAlign: message.isUser ? 'right' : 'left',
              mt: 0.5,
              color: 'grey.600'
            }}
          >
            {message.timestamp.toLocaleTimeString([], { 
              hour: '2-digit', 
              minute: '2-digit' 
            })}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm KOKO, your HYK Steel assistant. How can I help you today?",
      isUser: false,
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showCommentBox, setShowCommentBox] = useState(true);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Auto-hide comment box after 5 seconds
  useEffect(() => {
    if (showCommentBox) {
      const timer = setTimeout(() => {
        setShowCommentBox(false);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [showCommentBox]);

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage = {
      id: Date.now(),
      text: inputValue,
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:5001/api/chatbot/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: inputValue }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      const botMessage = {
        id: Date.now() + 1,
        text: data.answer,
        isUser: false,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Chat error:', error);
      const errorMessage = {
        id: Date.now() + 1,
        text: "Sorry, I'm having trouble connecting. Please try again later or contact us directly at +971-58-1820033.",
        isUser: false,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const toggleChat = () => {
    setIsOpen(!isOpen);
    // Show comment box again when opening chat
    if (!isOpen) {
      setShowCommentBox(false);
    }
  };

  const closeChat = () => {
    setIsOpen(false);
  };

  const handleCommentBoxClose = () => {
    setShowCommentBox(false);
  };

  return (
    <Box
      sx={{
        position: 'fixed',
        bottom: 20,
        right: 20,
        zIndex: 1000,
      }}
    >
      {/* Chat Box */}
      <Slide direction="up" in={isOpen} mountOnEnter unmountOnExit>
        <Paper
          elevation={8}
          sx={{
            width: 350,
            height: 500,
            display: 'flex',
            flexDirection: 'column',
            borderRadius: 2,
            overflow: 'hidden',
            border: '2px solid',
            borderColor: 'secondary.main',
            mb: 2
          }}
        >
          {/* Header */}
          <Box
            sx={{
              backgroundColor: 'secondary.main',
              color: 'white',
              p: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box
                component="img"
                src="/images/hyk-robot.png"
                alt="Hayek Robot"
                sx={{
                  width: 24,
                  height: 24
                }}
                onError={(e) => {
                  console.log('Robot logo failed to load');
                  e.target.style.display = 'none';
                }}
              />
              <Typography variant="h6" fontWeight="bold">
                KOKO Assistant
              </Typography>
            </Box>
            <IconButton 
              onClick={closeChat}
              sx={{ color: 'white' }}
              size="small"
            >
              <CloseIcon />
            </IconButton>
          </Box>

          {/* Messages */}
          <Box
            sx={{
              flex: 1,
              overflow: 'auto',
              p: 2,
              backgroundColor: 'grey.50',
            }}
          >
            {messages.map((message) => (
              <Box key={message.id}>
                <ChatMessage message={message} />
              </Box>
            ))}
            {isLoading && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <Box
                  component="img"
                  src="/images/hyk-robot.png"
                  alt="Hayek Robot"
                  sx={{
                    width: 32,
                    height: 32,
                    borderRadius: '50%',
                    objectFit: 'cover'
                  }}
                  onError={(e) => {
                    console.log('Robot logo failed to load for loading state');
                    e.target.style.display = 'none';
                  }}
                />
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <CircularProgress size={16} />
                  <Typography
                    sx={{
                      backgroundColor: 'grey.200',
                      color: 'black',
                      p: 1.5,
                      borderRadius: 2,
                    }}
                  >
                    Thinking...
                  </Typography>
                </Box>
              </Box>
            )}
            <div ref={messagesEndRef} />
          </Box>

          {/* Input */}
          <Box sx={{ p: 2, borderTop: 1, borderColor: 'grey.200' }}>
            <TextField
              fullWidth
              variant="outlined"
              placeholder="Type your message..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={isLoading}
              size="small"
              InputProps={{
                endAdornment: (
                  <IconButton 
                    onClick={handleSendMessage}
                    disabled={!inputValue.trim() || isLoading}
                    color="secondary"
                  >
                    <SendIcon />
                  </IconButton>
                )
              }}
            />
          </Box>
        </Paper>
      </Slide>

      {/* Comment Box - Appears above the button */}
      <Fade in={showCommentBox && !isOpen} timeout={2000}>
        <Paper
          elevation={8}
          sx={{
            position: 'absolute',
            bottom: 70,
            right: 0,
            width: 200,
            p: 2,
            backgroundColor: 'white',
            color: 'black',
            borderRadius: 2,
            border: '3px solid',
            borderColor: 'secondary.dark',
            '&::after': {
              content: '""',
              position: 'absolute',
              bottom: -8,
              right: 20,
              width: 0,
              height: 0,
              borderLeft: '8px solid transparent',
              borderRight: '8px solid transparent',
              borderTop: `8px solid ${theme => theme.palette.secondary.main}`,
            }
          }}
        >
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 1 }}>
            <Typography variant="body2" sx={{ fontWeight: 500, fontSize: '0.9rem' }}>
              Hi I'm KOKO your AI assistant
            </Typography>
            <IconButton 
              onClick={handleCommentBoxClose}
              size="small"
              sx={{ 
                color: 'white', 
                padding: '2px',
                '&:hover': {
                  backgroundColor: 'rgba(255,255,255,0.1)',
                }
              }}
            >
              <CloseIcon fontSize="small" />
            </IconButton>
          </Box>
        </Paper>
      </Fade>

      {/* Floating Robot Button */}
      <Zoom in={true} timeout={800}>
        <IconButton
          onClick={toggleChat}
          sx={{
            backgroundColor: 'secondary.main',
            color: 'white',
            width: 60,
            height: 60,
            '&:hover': {
              backgroundColor: 'secondary.dark',
              transform: 'scale(1.1)',
            },
            transition: 'all 0.3s ease',
            boxShadow: '0 4px 20px rgba(255, 215, 0, 0.4)',
          }}
        >
          <Box
            component="img"
            src="/images/hyk-robot.png"
            alt="Hayek Robot"
            sx={{
              width: 40,
              height: 40
            }}
            onError={(e) => {
              console.log('Robot logo failed to load for button');
              e.target.style.display = 'none';
            }}
          />
        </IconButton>
      </Zoom>

      {/* Pulse Animation */}
      <Fade in={!isOpen} timeout={1000}>
        <Box
          sx={{
            position: 'absolute',
            top: -10,
            left: -10,
            right: -10,
            bottom: -10,
            borderRadius: '50%',
            backgroundColor: 'secondary.main',
            opacity: 0.3,
            animation: 'pulse 2s infinite',
            zIndex: -1,
          }}
        />
      </Fade>
    </Box>
  );
};

export default Chatbot;