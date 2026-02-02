import React, { useRef, useState, useEffect } from 'react';
import { Box, Container, Typography, useTheme } from '@mui/material';
import { homeContent } from '../../content/homeContent';
import { useNavigate } from 'react-router-dom';

const Services = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const sectionRef = useRef(null);
  const servicesContainerRef = useRef(null);
  const serviceRefs = useRef([]);
  
  const [hoveredService, setHoveredService] = useState(null);
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });
  const [backgroundImage, setBackgroundImage] = useState(null);
  const [backgroundOpacity, setBackgroundOpacity] = useState(0);

  const filteredServices = homeContent.services.items;

  const serviceBackgrounds = [
    "/images/Design-engineer.png",
    "/images/fabrication-1.png", 
    "/images/site-erection.png",
    "/images/testing.png"
  ];

  // CONTENT SIZE CONTROLS - Adjust these values to change text sizes
  const contentSizes = {
    title: { xs: '1.5rem', md: '1.8rem' },        // Service title size
    paragraph: { xs: '0.85rem', md: '0.9rem' },   // Paragraph text size
    bulletPoints: { xs: '0.75rem', md: '0.8rem' } // Bullet points size
  };

  const handleMouseMove = (event) => {
    const rect = sectionRef.current.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setMousePosition({ x, y });
  };

  const handleTouchMove = (event) => {
    if (event.touches.length > 0) {
      const rect = sectionRef.current.getBoundingClientRect();
      const x = ((event.touches[0].clientX - rect.left) / rect.width) * 100;
      const y = ((event.touches[0].clientY - rect.top) / rect.height) * 100;
      setMousePosition({ x, y });
    }
  };

  const handleServiceHover = (index) => {
    setHoveredService(index);
    setBackgroundImage(serviceBackgrounds[index]);
    setBackgroundOpacity(0.4);
  };

  const handleMouseLeave = () => {
    setHoveredService(null);
    setBackgroundOpacity(0);
    setTimeout(() => {
      if (hoveredService === null) {
        setBackgroundImage(null);
      }
    }, 500);
  };

  const handleScroll = () => {
    if (servicesContainerRef.current && serviceRefs.current.length > 0) {
      const container = servicesContainerRef.current;
      const containerRect = container.getBoundingClientRect();
      const containerCenter = containerRect.left + (containerRect.width / 2);
      
      let closestService = 0;
      let minDistance = Infinity;

      serviceRefs.current.forEach((serviceEl, index) => {
        if (serviceEl) {
          const serviceRect = serviceEl.getBoundingClientRect();
          const serviceCenter = serviceRect.left + (serviceRect.width / 2);
          const distance = Math.abs(serviceCenter - containerCenter);

          if (distance < minDistance) {
            minDistance = distance;
            closestService = index;
          }
        }
      });

      if (closestService !== hoveredService) {
        setHoveredService(closestService);
        setBackgroundImage(serviceBackgrounds[closestService]);
        setBackgroundOpacity(0.6);
      }
    }
  };

  const handleServiceClick = (serviceIndex) => {
    const serviceId = filteredServices[serviceIndex].number;
    navigate(`/services/${serviceId}`);
  };

  const addServiceRef = (el, index) => {
    if (el && !serviceRefs.current.includes(el)) {
      serviceRefs.current[index] = el;
    }
  };

  const scrollToCenter = (index) => {
    if (servicesContainerRef.current && serviceRefs.current[index]) {
      const container = servicesContainerRef.current;
      const service = serviceRefs.current[index];
      const containerWidth = container.clientWidth;
      const serviceWidth = service.offsetWidth;
      const scrollLeft = service.offsetLeft - (containerWidth / 2) + (serviceWidth / 2);
      
      container.scrollTo({
        left: scrollLeft,
        behavior: 'smooth'
      });
    }
  };

  // Function to render formatted description with paragraphs and bullet points
  const renderDescription = (description) => {
    const parts = description.split('\n\n');
    return parts.map((part, index) => {
      if (part.startsWith('•')) {
        // This is a bullet points section - CENTERED CONTAINER with LEFT-ALIGNED TEXT
        const bulletPoints = part.split('\n');
        return (
          <Box 
            key={index} 
            sx={{ 
              mt: 1,
              display: 'flex',
              justifyContent: 'center',
              width: '100%'
            }}
          >
            <Box sx={{ 
              textAlign: 'left',
              maxWidth: '90%'
            }}>
              {bulletPoints.map((point, pointIndex) => (
                <Typography
                  key={pointIndex}
                  component="div"
                  sx={{
                    fontSize: contentSizes.bulletPoints,
                    lineHeight: 1.3,
                    color: 'primary.main',
                    opacity: 0.9,
                    mb: 0.5,
                    display: 'flex',
                    alignItems: 'flex-start',
                    textShadow: '0 1px 2px rgba(0,0,0,0.6)',
                  }}
                >
                  <span style={{ marginRight: '8px', flexShrink: 0 }}>•</span>
                  <span>{point.replace('•', '').trim()}</span>
                </Typography>
              ))}
            </Box>
          </Box>
        );
      } else {
        // This is a paragraph - CENTERED
        return (
          <Typography
            key={index}
            component="div"
            sx={{
              fontSize: contentSizes.paragraph,
              lineHeight: 1.4,
              color: 'primary.main',
              opacity: 0.9,
              mb: 1.5,
              textShadow: '0 1px 2px rgba(0,0,0,0.6)',
              textAlign: 'center',
            }}
          >
            {part}
          </Typography>
        );
      }
    });
  };

  return (
    <Box 
      ref={sectionRef}
      id="services"
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
      sx={{ 
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        py: 8,
        backgroundColor: 'transparent',
      }}
    >
      {/* Dynamic Background Image */}
      {backgroundImage && (
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundImage: `url(${backgroundImage})`,
            backgroundSize: 'cover',
            backgroundPosition: `${mousePosition.x}% ${mousePosition.y}%`,
            backgroundRepeat: 'no-repeat',
            transition: 'background-position 0.1s ease-out, opacity 0.5s ease',
            opacity: backgroundOpacity,
            zIndex: -1,
          }}
        />
      )}

      {/* Dark Overlay */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'linear-gradient(135deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.6) 100%)',
          zIndex: -1,
          opacity: backgroundImage ? 0.6 : 0.8,
          transition: 'opacity 0.5s ease',
        }}
      />

      {/* Subtle Pattern Overlay */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundImage: `radial-gradient(circle at 20% 30%, rgba(255,215,0,0.1) 0%, transparent 50%),
                           radial-gradient(circle at 80% 70%, rgba(255,215,0,0.05) 0%, transparent 50%)`,
          zIndex: -1,
          opacity: 0.3,
        }}
      />
      
      {/* REMOVED Container wrapper for edge-to-edge scrolling */}
      <Box sx={{ 
        position: 'relative', 
        zIndex: 1,
        width: '100%', // Full width for edge-to-edge
      }}>
        {/* Section Header - Keep centered but full width background */}
        <Box sx={{ 
          textAlign: 'center', 
          mb: 12,
          width: '100%',
        }} className="service-element">
          <Typography
            variant="h2"
            sx={{
              fontWeight: 800,
              color: 'primary.main',
              mb: 3,
              fontSize: { xs: '2.5rem', md: '4rem' },
              textShadow: '0 4px 20px rgba(0,0,0,0.9)',
              fontFamily: '"Manrope", "Helvetica", "Arial", sans-serif',
              letterSpacing: '-0.02em',
            }}
          >
            {homeContent.services.title}
          </Typography>
          <Typography
            variant="h6"
            sx={{
              color: 'primary.main',
              maxWidth: '800px',
              mx: 'auto',
              fontSize: { xs: '1.1rem', md: '1.4rem' },
              lineHeight: 1.6,
              opacity: 0.9,
              textShadow: '0 2px 12px rgba(0,0,0,0.8)',
              fontFamily: '"Manrope", "Helvetica", "Arial", sans-serif',
              fontWeight: 500,
            }}
          >
            {homeContent.services.subtitle}
          </Typography>
        </Box>

        {/* Portrait Services - Edge to Edge Scrolling */}
        <Box 
          ref={servicesContainerRef}
          onScroll={handleScroll}
          sx={{ 
            display: 'flex', 
            justifyContent: 'flex-start',
            alignItems: 'center',
            gap: { xs: 3, md: 4 },
            flexWrap: 'nowrap',
            minHeight: '600px', // Increased height for portrait
            overflowX: 'auto',
            overflowY: 'hidden',
            scrollSnapType: 'x mandatory',
            px: { xs: 2, md: 3 }, // Small padding for breathing room
            pb: 4,
            mx: 0,
            width: '100%',
            // Hide scrollbar for cleaner look
            '&::-webkit-scrollbar': {
              display: 'none',
            },
            scrollbarWidth: 'none',
          }}
        >
          {filteredServices.map((service, index) => (
            <Box
              key={index}
              ref={(el) => addServiceRef(el, index)}
              className="service-element"
              onMouseEnter={() => handleServiceHover(index)}
              onMouseLeave={handleMouseLeave}
              onTouchStart={() => {
                handleServiceHover(index);
                scrollToCenter(index);
              }}
              onTouchEnd={handleMouseLeave}
              sx={{
                position: 'relative',
                width: { xs: '320px', md: '380px' }, // Portrait width
                height: { xs: '500px', md: '580px' }, // Portrait height
                flexShrink: 0,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-start',
                alignItems: 'center',
                cursor: 'pointer',
                transition: 'all 0.4s ease',
                transform: hoveredService === index ? 'scale(1.02)' : 'scale(1)',
                scrollSnapAlign: 'center',
                // Portrait container styling
                borderRadius: '12px',
                border: '2px solid rgba(255, 215, 0, 0.4)',
                background: 'linear-gradient(135deg, rgba(255,215,0,0.15) 0%, rgba(255,193,7,0.1) 50%, rgba(255,215,0,0.05) 100%)',
                backdropFilter: 'blur(10px)',
                overflow: 'hidden',
                // First item starts from edge
                ...(index === 0 && {
                  ml: { xs: 0, md: 0 }
                }),
                // Last item ends at edge
                ...(index === filteredServices.length - 1 && {
                  mr: { xs: 0, md: 0 }
                }),
                '&:hover': {
                  borderColor: 'secondary.main',
                  boxShadow: '0 0 40px rgba(255, 215, 0, 0.4)',
                  '& .service-title': {
                    color: 'secondary.main',
                    transform: 'translateY(-3px)',
                  },
                  '& .service-content': {
                    opacity: 1,
                    transform: 'translateY(0)',
                  }
                }
              }}
              onClick={() => {
                handleServiceClick(index);
                scrollToCenter(index);
              }}
            >
              {/* Service Number Badge */}
              <Box
                sx={{
                  position: 'absolute',
                  top: 16,
                  left: 16,
                  background: 'rgba(255, 215, 0, 0.2)',
                  border: '1px solid rgba(255, 215, 0, 0.5)',
                  borderRadius: '8px',
                  padding: '4px 12px',
                  zIndex: 3,
                }}
              >
                <Typography
                  sx={{
                    color: 'primary.main',
                    fontSize: '0.9rem',
                    fontWeight: 700,
                    textShadow: '0 1px 2px rgba(0,0,0,0.8)',
                  }}
                >
                  {service.number}
                </Typography>
              </Box>

              {/* Service Content */}
              <Box
                className="service-content"
                sx={{
                  position: 'relative',
                  zIndex: 2,
                  textAlign: 'center',
                  padding: 4,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'flex-start',
                  height: '100%',
                  pt: 8,
                  opacity: 0.95,
                  transform: 'translateY(0)',
                  transition: 'all 0.4s ease',
                  overflow: 'hidden',
                  width: '100%',
                }}
              >
                {/* Service Title */}
                <Typography
                  className="service-title"
                  variant="h4"
                  sx={{
                    fontWeight: 700,
                    color: 'primary.main',
                    fontSize: contentSizes.title,
                    fontFamily: '"Manrope", "Helvetica", "Arial", sans-serif',
                    lineHeight: 1.3,
                    mb: 3,
                    mt: 0,
                    transition: 'all 0.4s ease',
                    textShadow: '0 2px 8px rgba(0,0,0,0.8)',
                    textAlign: 'center',
                  }}
                >
                  {service.title}
                </Typography>

                {/* Service Description with formatted content */}
                <Box sx={{ 
                  flex: 1,
                  overflow: 'auto',
                  width: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  py: 1,
                  '&::-webkit-scrollbar': {
                    width: '4px',
                  },
                  '&::-webkit-scrollbar-track': {
                    background: 'transparent',
                  },
                  '&::-webkit-scrollbar-thumb': {
                    background: 'rgba(255,215,0,0.3)',
                    borderRadius: '2px',
                  },
                }}>
                  {renderDescription(service.description)}
                </Box>
              </Box>

              {/* Hover Effect Glow */}
              <Box
                sx={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  background: 'radial-gradient(circle at center, rgba(255,215,0,0.2) 0%, transparent 70%)',
                  opacity: hoveredService === index ? 1 : 0,
                  transition: 'opacity 0.4s ease',
                  zIndex: 1,
                  borderRadius: '12px',
                }}
              />

              {/* Bottom Gradient Overlay */}
              <Box
                sx={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  width: '100%',
                  height: '30%',
                  background: 'linear-gradient(to top, rgba(0,0,0,0.3) 0%, transparent 100%)',
                  zIndex: 1,
                  pointerEvents: 'none',
                }}
              />
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default Services;