import React from 'react';
import { Box, Container, Typography, Grid, Link, useTheme } from '@mui/material';
import { homeContent } from '../../content/homeContent';

const Footer = () => {
  const theme = useTheme();
  const currentYear = new Date().getFullYear();

  // Format phone number for tel: link (remove spaces, dashes, etc.)
  const formattedPhone = homeContent.contact.phone.replace(/[\s\-\(\)]/g, '');
  
  // Format address for Google Maps
  const mapsAddress = encodeURIComponent(homeContent.contact.address);

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: '#FFFFFF',
        color: 'black',
        py: 8,
        borderTop: `4px solid ${theme.palette.secondary.main}`,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background Pattern - Lighter version */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `
            radial-gradient(circle at 20% 80%, ${theme.palette.secondary.main}05 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, ${theme.palette.secondary.main}02 0%, transparent 50%)
          `,
          zIndex: 0,
        }}
      />
      
      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
        <Grid container spacing={6}>
          <Grid item xs={12} md={6}>
            {/* Logo */}
            <Box sx={{ mb: 3 }}>
              <img 
                src="/images/hyk-logo.png" 
                alt="HYK Steel Construction" 
                style={{ 
                  width: '180px', 
                  height: 'auto',                
                }} 
              />
            </Box>
            
            <Typography
              variant="body1"
              sx={{
                color: 'black',
                mb: 3,
                maxWidth: '400px',
                lineHeight: 1.6,
                fontSize: '1.1rem',
              }}
            >
              Premium steel construction and contracting services with uncompromising quality and precision engineering. Building the future with strength and reliability.
            </Typography>
            
            <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
              <Link
                href="#"
                sx={{
                  color: 'black',
                  textDecoration: 'none',
                  opacity: 0.8,
                  '&:hover': {
                    color: 'secondary.main',
                    opacity: 1,
                  },
                }}
              >
                Privacy Policy
              </Link>
              <Link
                href="#"
                sx={{
                  color: 'black',
                  textDecoration: 'none',
                  opacity: 0.8,
                  '&:hover': {
                    color: 'secondary.main',
                    opacity: 1,
                  },
                }}
              >
                Terms of Service
              </Link>
            </Box>
            
            <Typography
              variant="body2"
              sx={{
                color: 'black',
                fontSize: '0.9rem',
                opacity: 0.8,
              }}
            >
              © {currentYear} HYK Steel Construction and Contracting. All rights reserved.
            </Typography>
          </Grid>
          
          <Grid item xs={12} md={6}>
            <Grid container spacing={4}>
              <Grid item xs={12} sm={6}>
                <Typography
                  variant="h6"
                  sx={{
                    color: 'black',
                    mb: 3,
                    fontWeight: 700,
                    fontSize: '1.2rem',
                    position: 'relative',
                    '&::after': {
                      content: '""',
                      position: 'absolute',
                      bottom: '-8px',
                      left: '0',
                      width: '40px',
                      height: '2px',
                      backgroundColor: 'secondary.main',
                    }
                  }}
                >
                  Contact Info
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {/* Clickable Phone */}
                  <Link
                    href={`tel:${formattedPhone}`}
                    sx={{
                      color: 'black',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                      opacity: 0.8,
                      textDecoration: 'none',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        color: 'secondary.main',
                        opacity: 1,
                        transform: 'translateX(5px)',
                      },
                    }}
                  >
                    <Box component="span" sx={{ color: 'secondary.main' }}>📞</Box>
                    {homeContent.contact.phone}
                  </Link>

                  {/* Clickable Email */}
                  <Link
                    href={`mailto:${homeContent.contact.email}?subject=Inquiry from HYK Steel Website&body=Hello HYK Steel Team, I would like to get more information about your services.`}
                    sx={{
                      color: 'black',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                      opacity: 0.8,
                      textDecoration: 'none',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        color: 'secondary.main',
                        opacity: 1,
                        transform: 'translateX(5px)',
                      },
                    }}
                  >
                    <Box component="span" sx={{ color: 'secondary.main' }}>✉️</Box>
                    {homeContent.contact.email}
                  </Link>

                  {/* Clickable Address - Opens Google Maps */}
                  <Link
                    href={`https://www.google.com/maps/search/?api=1&query=${mapsAddress}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                      color: 'black',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 1,
                      lineHeight: 1.5,
                      opacity: 0.8,
                      textDecoration: 'none',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        color: 'secondary.main',
                        opacity: 1,
                        transform: 'translateX(5px)',
                      },
                    }}
                  >
                    <Box component="span" sx={{ color: 'secondary.main', mt: '2px' }}>📍</Box>
                    {homeContent.contact.address}
                  </Link>
                </Box>
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <Typography
                  variant="h6"
                  sx={{
                    color: 'black',
                    mb: 3,
                    fontWeight: 700,
                    fontSize: '1.2rem',
                    position: 'relative',
                    '&::after': {
                      content: '""',
                      position: 'absolute',
                      bottom: '-8px',
                      left: '0',
                      width: '40px',
                      height: '2px',
                      backgroundColor: 'secondary.main',
                    }
                  }}
                >
                  Quick Links
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                  {['Home', 'Services', 'Projects', 'About', 'Contact'].map((item) => (
                    <Link
                      key={item}
                      href={`#${item.toLowerCase()}`}
                      sx={{
                        color: 'black',
                        textDecoration: 'none',
                        fontSize: '1rem',
                        transition: 'all 0.3s ease',
                        padding: '4px 0',
                        borderBottom: '1px solid transparent',
                        opacity: 0.8,
                        '&:hover': {
                          color: 'black',
                          borderBottomColor: 'secondary.main',
                          transform: 'translateX(5px)',
                          opacity: 1,
                        },
                      }}
                    >
                      {item}
                    </Link>
                  ))}
                </Box>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Footer;