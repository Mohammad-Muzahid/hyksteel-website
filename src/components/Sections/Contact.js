import React, { useEffect, useRef } from 'react';
import { Box, Container, Typography, Button, Grid, useTheme, Link } from '@mui/material';
import { gsap } from 'gsap';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import { homeContent } from '../../content/homeContent';

const Contact = () => {
  const theme = useTheme();
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);
  const infoRefs = useRef([]);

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
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
    )
    .fromTo(subtitleRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
      "-=0.5"
    )
    .fromTo(infoRefs.current,
      { opacity: 0, x: -30 },
      { opacity: 1, x: 0, duration: 0.8, stagger: 0.2, ease: "power3.out" },
      "-=0.3"
    )
    .fromTo(ctaRef.current,
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 0.6, ease: "back.out(1.7)" },
      "-=0.4"
    );
  }, []);

  const addToRefs = (el) => {
    if (el && !infoRefs.current.includes(el)) {
      infoRefs.current.push(el);
    }
  };

  // Format phone number for tel: link (remove spaces, dashes, etc.)
  const formattedPhone = homeContent.contact.phone.replace(/[\s\-\(\)]/g, '');
  
  // Format address for Google Maps
  const mapsAddress = encodeURIComponent(homeContent.contact.address);

  const contactInfo = [
    { 
      icon: <PhoneIcon />, 
      text: homeContent.contact.phone,
      href: `tel:${formattedPhone}`,
      description: "Call us directly",
      ref: addToRefs,
    },
    { 
      icon: <EmailIcon />, 
      text: homeContent.contact.email,
      href: `mailto:${homeContent.contact.email}?subject=Inquiry from HYK Steel Website&body=Hello HYK Steel Team, I would like to get more information about your services.`,
      description: "Send us an email",
      ref: addToRefs,
    },
    { 
      icon: <LocationOnIcon />, 
      text: homeContent.contact.address,
      href: `https://www.google.com/maps/search/?api=1&query=${mapsAddress}`,
      description: "View on Google Maps",
      ref: addToRefs,
    },
  ];

  return (
    <Box 
      ref={sectionRef}
      id="contact"
      sx={{ 
        py: { xs: 8, md: 12 },
        backgroundColor: 'black',
      }}
    >
      <Container maxWidth="xl">
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Typography
            ref={titleRef}
            variant="h2"
            sx={{
              fontWeight: 700,
              color: 'white',
              mb: 3,
              fontSize: { xs: '2rem', md: '2.5rem' },
              lineHeight: 1.2,
            }}
          >
            {homeContent.contact.title}
          </Typography>
          <Typography
            ref={subtitleRef}
            variant="h6"
            sx={{
              color: 'rgba(255, 255, 255, 0.8)',
              maxWidth: '600px',
              mx: 'auto',
              fontSize: '1.2rem',
              mb: 6,
            }}
          >
            {homeContent.contact.subtitle}
          </Typography>
        </Box>

        <Grid container spacing={6} justifyContent="center">
          <Grid item xs={12} md={10} lg={8}>
            <Box sx={{ textAlign: 'center' }}>
              <Grid container spacing={4} sx={{ mb: 6 }}>
                {contactInfo.map((info, index) => (
                  <Grid item xs={12} md={4} key={index}>
                    <Box
                      ref={info.ref}
                      sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        p: 2,
                        height: '100%',
                        marginLeft: '15px',
                      }}
                    >
                      {/* Clickable Icon Container */}
                      <Link
                        href={info.href}
                        target={info.href.includes('maps') ? '_blank' : '_self'}
                        rel={info.href.includes('maps') ? 'noopener noreferrer' : ''}
                        sx={{
                          backgroundColor: 'secondary.main',
                          color: 'black',
                          borderRadius: '50%',
                          width: 60,
                          height: 60,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          mb: 2,
                          textDecoration: 'none',
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            backgroundColor: 'secondary.dark',
                            transform: 'scale(1.1)',
                            boxShadow: '0 4px 20px rgba(255, 215, 0, 0.4)',
                          }
                        }}
                      >
                        {info.icon}
                      </Link>
                      
                      {/* Clickable Text */}
                      <Link
                        href={info.href}
                        target={info.href.includes('maps') ? '_blank' : '_self'}
                        rel={info.href.includes('maps') ? 'noopener noreferrer' : ''}
                        sx={{
                          color: 'white',
                          fontWeight: 600,
                          textAlign: 'center',
                          fontSize: '1rem',
                          lineHeight: 1.4,
                          maxWidth: '200px',
                          margin: '0 auto',
                          textDecoration: 'none',
                          display: 'block',
                          mb: 1,
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            color: 'secondary.main',
                            transform: 'translateY(-2px)',
                          }
                        }}
                      >
                        {info.text}
                      </Link>
                      
                      {/* Description */}
                      <Typography
                        variant="caption"
                        sx={{
                          color: 'rgba(255, 255, 255, 0.7)',
                          textAlign: 'center',
                          fontSize: '0.8rem',
                          fontStyle: 'italic',
                        }}
                      >
                        {info.description}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>

              <Box ref={ctaRef}>
                <Button
                  variant="contained"
                  size="large"
                  startIcon={<PhoneIcon />}
                  component={Link}
                  href={`tel:${formattedPhone}`}
                  sx={{
                    backgroundColor: 'secondary.main',
                    color: 'black',
                    fontSize: '1.1rem',
                    px: 6,
                    py: 1.5,
                    fontWeight: 700,
                    textDecoration: 'none',
                    '&:hover': {
                      backgroundColor: 'secondary.dark',
                      transform: 'translateY(-2px)',
                      boxShadow: `0 8px 25px ${theme.palette.secondary.main}40`,
                    },
                    boxShadow: `0 4px 15px ${theme.palette.secondary.main}30`,
                    transition: 'all 0.3s ease',
                  }}
                >
                  Contact Us Today
                </Button>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Contact;