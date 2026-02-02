import React, { useEffect, useRef, useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  useTheme,
  Drawer,
  List,
  ListItem,
  IconButton,
  Link
} from '@mui/material';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { homeContent } from '../../content/homeContent';
import { useNavigate } from 'react-router-dom';
import PhoneIcon from '@mui/icons-material/Phone';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const heroRef = useRef(null);
  const headingRef = useRef(null);
  const textRef = useRef(null);
  const statsRef = useRef(null);
  const menuRef = useRef(null);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleGetQuote = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // UPDATED: Navigate to ServicesScreen instead of scrolling
  const handleServicesClick = () => {
    navigate('/services'); // This will navigate to your ServicesScreen
    setMobileOpen(false);
  };

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileOpen(false);
  };

  // Format phone number for tel: link (remove spaces, dashes, etc.)
  const formattedPhone = homeContent.contact.phone.replace(/[\s\-\(\)]/g, '');

  // UPDATED: All menu items now use onClick for consistent behavior
  const menuItems = [
    { label: 'Services', onClick: handleServicesClick }, // Uses navigation
    { label: 'Projects', onClick: () => scrollToSection('projects') },
    { label: 'About', onClick: () => scrollToSection('about') },
    { label: 'Contact', onClick: () => scrollToSection('contact') }
  ];

  useEffect(() => {
    const tl = gsap.timeline();
    
    // Animate menu first
    tl.fromTo(menuRef.current, 
      { opacity: 0, y: -50 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
    )
    .fromTo(headingRef.current, 
      { opacity: 0, y: 80 },
      { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" },
      "-=0.8"
    )
    .fromTo(textRef.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out" },
      "-=0.8"
    )
    .fromTo(statsRef.current,
      { opacity: 0, x: 50 },
      { opacity: 1, x: 0, duration: 1.2, ease: "power3.out" },
      "-=0.6"
    );
  }, []);

  const drawer = (
    <Box sx={{ 
      textAlign: 'center', 
      py: 1, 
      backgroundColor: 'rgba(255, 255, 255, 0.95)', 
      height: '100%',
      backdropFilter: 'blur(10px)',
      display: 'flex',
      flexDirection: 'column',
    }}>
      {/* Drawer Header with Close Button */}
      <Box sx={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        px: 2,
        py: 1,
        borderBottom: '1px solid rgba(0,0,0,0.1)'
      }}>
        <img 
          src="/images/hyk-logo.png" 
          alt="HYK Steel Construction" 
          style={{ 
            width: '140px',
            height: 'auto',
          }} 
        />
        <IconButton 
          onClick={handleDrawerToggle}
          sx={{ color: '#000000' }}
        >
          <CloseIcon />
        </IconButton>
      </Box>
      
      <List sx={{ pt: 0, flex: 1 }}>
        {menuItems.map((item) => (
          <ListItem key={item.label} disablePadding>
            <Button 
              onClick={item.onClick} // UPDATED: Directly use onClick
              fullWidth 
              sx={{ 
                justifyContent: 'center', 
                py: 2,
                color: '#000000',
                fontWeight: 600,
                fontSize: '1.1rem',
                '&:hover': {
                  color: '#FFD700',
                  backgroundColor: 'rgba(255, 215, 0, 0.1)',
                },
              }}
            >
              {item.label}
            </Button>
          </ListItem>
        ))}
        <ListItem disablePadding sx={{ mt: 2 }}>
          <Button
            startIcon={<PhoneIcon />}
            component={Link}
            href={`tel:${formattedPhone}`}
            fullWidth
            sx={{
              justifyContent: 'center',
              py: 2,
              color: '#FFD700',
              fontWeight: 700,
              fontSize: '1.1rem',
              border: '2px solid #FFD700',
              mx: 2,
              borderRadius: '8px',
              textDecoration: 'none',
              '&:hover': {
                backgroundColor: '#FFD700',
                color: '#000000',
              },
            }}
          >
            +971-58-1820033
          </Button>
        </ListItem>
      </List>
    </Box>
  );

  return (
    <Box
      ref={heroRef}
      className="section-with-video"
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        pt: 0,
      }}
    >
      {/* Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="video-background"
      >
        <source src="/videos/hero-background.mp4" type="video/mp4" />
      </video>
      
      {/* Dark Overlay */}
      <Box 
        className="video-overlay"
        sx={{
          background: 'rgba(0, 0, 0, 0.4)',
        }}
      />

      {/* Desktop Menu Items - Top Right */}
      <Box
        ref={menuRef}
        sx={{
          position: 'absolute',
          top: 40,
          right: 40,
          display: { xs: 'none', md: 'flex' },
          alignItems: 'center',
          gap: 4,
          zIndex: 1000,
        }}
      >
        {menuItems.map((item) => (
          <Button
            key={item.label}
            onClick={item.onClick} // UPDATED: Directly use onClick
            sx={{
              color: '#FFFFFF',
              fontWeight: 700,
              fontSize: '1rem',
              position: 'relative',
              padding: '8px 0',
              minWidth: 'auto',
              textTransform: 'none',
              letterSpacing: '0.5px',
              '&:hover': {
                color: '#FFD700',
                backgroundColor: 'transparent',
              },
              '&::after': {
                content: '""',
                position: 'absolute',
                bottom: '-2px',
                left: '0',
                width: '0',
                height: '2px',
                backgroundColor: '#FFD700',
                transition: 'width 0.3s ease',
              },
              '&:hover::after': {
                width: '100%',
              }
            }}
          >
            {item.label}
          </Button>
        ))}
        
        {/* Clickable Phone Number Button */}
        <Button
          startIcon={<PhoneIcon />}
          component={Link}
          href={`tel:${formattedPhone}`}
          sx={{
            color: '#FFFFFF',
            fontWeight: 700,
            border: '2px solid',
            borderColor: '#FFD700',
            px: 3,
            py: 1,
            fontSize: '1rem',
            textTransform: 'none',
            borderRadius: '8px',
            textDecoration: 'none',
            '&:hover': {
              backgroundColor: '#FFD700',
              color: '#000000',
              transform: 'translateY(-2px)',
              boxShadow: '0 4px 15px rgba(255, 215, 0, 0.3)',
            },
            transition: 'all 0.3s ease',
          }}
        >
          +971-58-1820033
        </Button>
      </Box>

      {/* Desktop Logo - Top Left - ORIGINAL COLORS */}
      <Box
        sx={{
          position: 'absolute',
          top: 30,
          left: 40,
          zIndex: 1000,
          display: { xs: 'none', md: 'block' },
        }}
      >
        <img 
          src="/images/hyk-logo.png" 
          alt="HYK Steel Construction" 
          style={{ 
            width: '200px',
            height: 'auto',
          }} 
          onError={(e) => {
            console.log('Logo failed to load');
            e.target.style.display = 'none';
          }}
        />
      </Box>

      {/* Mobile Header */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          display: { xs: 'flex', md: 'none' },
          justifyContent: 'space-between',
          alignItems: 'center',
          px: 3,
          py: 2,
          backgroundColor: 'rgba(0, 0, 0, 0.3)',
          backdropFilter: 'blur(10px)',
        }}
      >
        {/* Mobile Logo - ORIGINAL COLORS */}
        <Box>
          <img 
            src="/images/hyk-logo.png" 
            alt="HYK Steel Construction" 
            style={{ 
              width: '140px',
              height: 'auto',
            }} 
          />
        </Box>

        {/* Mobile Menu Button */}
        <IconButton
          onClick={handleDrawerToggle}
          sx={{
            color: '#FFFFFF',
            padding: '8px',
            '&:hover': {
              backgroundColor: 'rgba(255, 215, 0, 0.2)',
            }
          }}
        >
          <MenuIcon fontSize="large" />
        </IconButton>
      </Box>

      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ 
          keepMounted: true,
          sx: {
            '& .MuiBackdrop-root': {
              backgroundColor: 'rgba(0, 0, 0, 0.5)',
            }
          }
        }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': { 
            boxSizing: 'border-box', 
            width: 280,
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)',
            borderRight: 'none',
          },
        }}
      >
        {drawer}
      </Drawer>
      
      <Container maxWidth="xl" sx={{ position: 'relative' }}>
        <Grid container spacing={6} alignItems="center">
          <Grid item xs={12} md={7}>
            <Box sx={{ 
              position: 'relative', 
              zIndex: 1, 
              mt: { xs: 12, md: 0 },
              textAlign: { xs: 'left', md: 'left' }
            }}>
              <Typography
                ref={headingRef}
                variant="h1"
                sx={{
                  fontWeight: 800,
                  color: 'primary.main',
                  mb: 1,
                  fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4rem' },
                  lineHeight: 1.2,
                  textShadow: '0 2px 10px rgba(0,0,0,0.5)',
                  minHeight: { xs: 'auto', md: '80px' },
                }}
              >
                {homeContent.hero.title.split(',')[0]}
                <Box 
                  component="span" 
                  sx={{ 
                    color: 'secondary.main', 
                    display: 'block',
                    background: `linear-gradient(135deg, ${theme.palette.secondary.main} 0%, ${theme.palette.secondary.dark} 100%)`,
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    lineHeight: 1.1,
                    marginTop: '0.5rem',
                    paddingBottom: '0.5rem',
                  }}
                >
                  {homeContent.hero.title.split(',')[1]}
                </Box>
              </Typography>
              
              <Typography
                ref={textRef}
                variant="h5"
                sx={{
                  color: 'primary.main',
                  mb: 5,
                  fontSize: { xs: '1.1rem', md: '1.4rem' },
                  lineHeight: 1.6,
                  maxWidth: '600px',
                  textShadow: '0 2px 5px rgba(0,0,0,0.5)',
                  mx: { xs: 0, md: 0 },
                  marginTop: '0.5rem',
                }}
              >
                {homeContent.hero.subtitle}
              </Typography>

              <Box sx={{ textAlign: { xs: 'left', md: 'left' } }}>
                <Button
                  variant="contained"
                  size="large"
                  onClick={handleGetQuote}
                  sx={{
                    backgroundColor: 'secondary.main',
                    color: 'black',
                    fontStyle: 'bold',
                    fontSize: '1.1rem',
                    px: 4,
                    py: 1.5,
                    fontWeight: 700,
                    '&:hover': {
                      backgroundColor: 'secondary.dark',
                      transform: 'translateY(-2px)',
                      boxShadow: `0 8px 25px ${theme.palette.secondary.main}40`,
                    },
                    boxShadow: `0 4px 15px ${theme.palette.secondary.main}30`,
                  }}
                >
                  {homeContent.hero.ctaButton}
                </Button>
              </Box>
            </Box>
          </Grid>
          
          {/* Stats Section - TRIANGLE LAYOUT with CENTERED NUMBERS */}
          <Grid item xs={12} md={5}>
            <Box
              ref={statsRef}
              sx={{
                position: { xs: 'relative', md: 'absolute' },
                right: { xs: 'auto', md: '40px' },
                top: { xs: 'auto', md: '50%' },
                transform: { xs: 'none', md: 'translateY(-50%)' },
                display: 'flex',
                flexDirection: 'column',
                alignItems: { xs: 'flex-start', md: 'flex-end' },
                gap: { xs: 2, md: 3 },
                zIndex: 2,
                mt: { xs: 4, md: 0 },
                width: { xs: '100%', md: 'auto' },
              }}
            >
              {/* Top Row - Years and Projects side by side */}
              <Box sx={{ 
                display: 'flex', 
                gap: 4, 
                justifyContent: { xs: 'space-between', md: 'flex-end' },
                alignItems: 'flex-start',
                width: { xs: '100%', md: 'auto' },
              }}>
                {/* Years Experience */}
                <Box sx={{ 
                  textAlign: 'center',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center'
                }}>
                  <Typography
                    variant="h3"
                    sx={{
                      fontWeight: 800,
                      color: 'secondary.main',
                      mb: 0.5,
                      fontSize: { xs: '2rem', md: '2.5rem' },
                      textShadow: '0 2px 5px rgba(0,0,0,0.5)',
                      lineHeight: 1,
                      width: '100%',
                      textAlign: 'center'
                    }}
                  >
                    3+
                  </Typography>
                  <Typography 
                    variant="body2" 
                    sx={{ 
                      color: 'primary.main', 
                      fontWeight: 600,
                      fontSize: '0.9rem',
                      textShadow: '0 1px 3px rgba(0,0,0,0.5)',
                      textAlign: 'center',
                      width: '100%'
                    }}
                  >
                    Years Experience
                  </Typography>
                </Box>
                
                {/* Projects Completed */}
                <Box sx={{ 
                  textAlign: 'center',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center'
                }}>
                  <Typography
                    variant="h3"
                    sx={{
                      fontWeight: 800,
                      color: 'secondary.main',
                      mb: 0.5,
                      fontSize: { xs: '2rem', md: '2.5rem' },
                      textShadow: '0 2px 5px rgba(0,0,0,0.5)',
                      lineHeight: 1,
                      width: '100%',
                      textAlign: 'center'
                    }}
                  >
                    30+
                  </Typography>
                  <Typography 
                    variant="body2" 
                    sx={{ 
                      color: 'primary.main', 
                      fontWeight: 600,
                      fontSize: '0.9rem',
                      textShadow: '0 1px 3px rgba(0,0,0,0.5)',
                      textAlign: 'center',
                      width: '100%'
                    }}
                  >
                    Projects Completed
                  </Typography>
                </Box>
              </Box>

              {/* Bottom Row - Steel Structures CENTERED */}
              <Box sx={{ 
                width: '100%',
                display: 'flex',
                justifyContent: 'center',
                marginTop: { xs: 1, md: 0 },
              }}>
                <Box sx={{ 
                  textAlign: 'center',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center'
                }}>
                  <Typography
                    variant="h3"
                    sx={{
                      fontWeight: 800,
                      color: 'secondary.main',
                      mb: 0.5,
                      fontSize: { xs: '2rem', md: '2.5rem' },
                      textShadow: '0 2px 5px rgba(0,0,0,0.5)',
                      lineHeight: 1,
                      width: '100%',
                      textAlign: 'center'
                    }}
                  >
                    70+
                  </Typography>
                  <Typography 
                    variant="body2" 
                    sx={{ 
                      color: 'primary.main', 
                      fontWeight: 600,
                      fontSize: '0.9rem',
                      textShadow: '0 1px 3px rgba(0,0,0,0.5)',
                      textAlign: 'center',
                      width: '100%'
                    }}
                  >
                    Our Family
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Hero;