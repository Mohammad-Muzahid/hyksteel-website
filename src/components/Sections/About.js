import React, { useEffect, useRef } from 'react';
import { Box, Container, Typography, Grid, useTheme } from '@mui/material';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useNavigate } from 'react-router-dom';
import { homeContent } from '../../content/homeContent';

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const imageRef = useRef(null);
  const contentRef = useRef(null);

  // Add this function to handle consultation button click
  const handleGetConsultation = () => {
    // Scroll to contact section
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse',
      }
    });

    tl.fromTo(titleRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
    )
    .fromTo(imageRef.current,
      { opacity: 0, x: 30 },
      { opacity: 1, x: 0, duration: 1, ease: "power3.out" },
      "-=0.5"
    )
    .fromTo(contentRef.current,
      { opacity: 0, x: -30 },
      { opacity: 1, x: 0, duration: 1, ease: "power3.out" },
      "-=0.5"
    );
  }, []);

  const handleViewProjects = () => {
    navigate('/projects');
  };

  // Bullet points data - MODIFY THIS ARRAY TO ADD/REMOVE/EDIT BULLET POINTS
  const bulletPoints = [
    "Complete in-house solutions: Design, Fabrication, Installation, and Testing",
    "Qualified engineers and certified welders", 
    "Commitment to safety, quality, and timely delivery",
    "Proven expertise across industrial, commercial, and residential projects"
    // "24/7 customer support and maintenance" - REMOVED AS REQUESTED
  ];

  return (
    <Box 
      ref={sectionRef}
      id="about"
      className="section-with-video"
      sx={{ 
        py: { xs: 6, md: 8 },
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: -2,
        }}
      >
        <source src="/videos/second-layer.mp4" type="video/mp4" />
      </video>
      
      {/* Dark Overlay */}
      <Box 
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'rgba(0, 0, 0, 0.4)',
          zIndex: -1,
        }}
      />
      
      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
        <Grid container spacing={6} alignItems="center">
          {/* Content Column - LEFT SIDE (Text) */}
          <Grid item xs={12} md={6} lg={6}>
            <Box ref={contentRef} sx={{ pr: { md: 6 } }}>
              <Typography
                ref={titleRef}
                variant="h2"
                sx={{
                  fontWeight: 700,
                  color: 'primary.main',
                  mb: 3,
                  whiteSpace: 'pre-line',
                  fontSize: { xs: '2rem', md: '2.5rem' },
                  lineHeight: 1.2,
                  textShadow: '0 2px 10px rgba(0,0,0,0.5)',
                }}
              >
                Shaping Structures<br />Delivering Excellence
              </Typography>
              
              <Typography
                variant="body1"
                sx={{
                  color: 'primary.main',
                  lineHeight: 1.7,
                  fontSize: '1rem',
                  mb: 4,
                  textShadow: '0 1px 5px rgba(0,0,0,0.5)',
                  maxWidth: '90%', // Reduced text box width
                }}
              >
                At HYK Steel Construction, we specialize in delivering high-quality steel structures with precision and efficiency. From concept to completion, our focus is on timely execution, robust construction, and exceeding client expectations on every project.
              </Typography>

              {/* Why Choose HYK Steel Section */}
              <Box sx={{ mb: 4 }}>
                <Typography
                  variant="h5"
                  sx={{
                    color: 'secondary.main',
                    mb: 3,
                    fontWeight: 600,
                    fontSize: '1.3rem',
                    textShadow: '0 1px 5px rgba(0,0,0,0.5)',
                  }}
                >
                  Why Choose HYK Steel?
                </Typography>
                
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {bulletPoints.map((item, index) => (
                    <Box key={index} sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                      {/* Yellow Hexagon Bolt Icon */}
                      <Box
                        sx={{
                          width: '20px',
                          height: '20px',
                          minWidth: '20px',
                          background: 'secondary.main',
                          clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          marginTop: '2px',
                          flexShrink: 0,
                        }}
                      >
                        {/* Small bolt inside hexagon */}
                        <Box
                          sx={{
                            width: '8px',
                            height: '9px',
                            background: 'gold',
                            clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                          }}
                        />
                      </Box>
                      <Typography
                        variant="body1"
                        sx={{
                          color: 'primary.main',
                          textShadow: '0 1px 3px rgba(0,0,0,0.5)',
                          lineHeight: 1.5,
                          fontSize: '0.95rem',
                        }}
                      >
                        {item}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Box>

              {/* Call to Action Buttons */}
              <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
                <Box
                  onClick={handleViewProjects}
                  sx={{
                    backgroundColor: 'secondary.main',
                    color: 'black',
                    padding: '12px 30px',
                    borderRadius: 2,
                    fontWeight: 700,
                    fontSize: '1rem',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-3px)',
                      boxShadow: '0 10px 25px rgba(255,215,0,0.4)',
                    }
                  }}
                >
                  View Our Projects
                </Box>
                <Box
                  onClick={handleGetConsultation} // Add onClick handler
                  sx={{
                    border: '2px solid',
                    borderColor: 'secondary.main',
                    color: 'secondary.main',
                    padding: '10px 30px',
                    borderRadius: 2,
                    fontWeight: 700,
                    fontSize: '1rem',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      backgroundColor: 'secondary.main',
                      color: 'primary.main',
                      transform: 'translateY(-3px)',
                    }
                  }}
                >
                  Get Free Consultation
                </Box>
              </Box>
            </Box>
          </Grid>

          {/* Image Column - RIGHT SIDE (Image) */}
          <Grid item xs={12} md={6} lg={6}>
            <Box
              ref={imageRef}
              sx={{
                position: 'relative',
                height: { xs: 300, md: 500 },
                borderRadius: 3,
                overflow: 'hidden',
                boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
                '&:hover': {
                  transform: 'scale(1.02)',
                  boxShadow: '0 25px 50px rgba(255,215,0,0.3)',
                },
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <img 
                src="/images/about-landscape.png"
                alt="HYK Steel Construction Projects"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center',
                  display: 'block',
                }}
                onError={(e) => {
                  console.log('Image not found at /images/about-landscape.png');
                  e.target.style.display = 'none';
                  const parent = e.target.parentElement;
                  parent.style.background = `linear-gradient(135deg, #1a1a1a, #2d2d2d)`;
                  parent.style.display = 'flex';
                  parent.style.alignItems = 'center';
                  parent.style.justifyContent = 'center';
                  parent.style.flexDirection = 'column';
                  parent.style.padding = '20px';
                  parent.innerHTML = `
                    <div style="color: #FFD700; font-size: 2rem; margin-bottom: 10px;">🏗️</div>
                    <div style="color: #FFFFFF; font-size: 1.1rem; font-weight: 600; text-align: center; margin-bottom: 5px;">
                      HYK Steel Construction
                    </div>
                    <div style="color: #CCCCCC; font-size: 0.9rem; text-align: center;">
                      Professional Steel Solutions
                    </div>
                  `;
                }}
                onLoad={() => {
                  console.log('About landscape image loaded successfully!');
                }}
              />
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default About;