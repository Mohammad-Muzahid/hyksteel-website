import React, { useRef, useEffect, useState } from 'react';
import { Box, Container, Typography, useTheme } from '@mui/material';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Import images directly
import client1 from '../../assets/client1.png';
import client2 from '../../assets/client2.png';
import client3 from '../../assets/client3.png';
import client4 from '../../assets/client4.png';
import client5 from '../../assets/client5.png';
import client6 from '../../assets/client6.png';
import client7 from '../../assets/client7.png';
import client8 from '../../assets/client8.png';
import client9 from '../../assets/client9.png';
import client10 from '../../assets/client10.png';
import client11 from '../../assets/client11.png';
import client12 from '../../assets/client12.png';
import client13 from '../../assets/client13.png';

gsap.registerPlugin(ScrollTrigger);

const Clients = () => {
  const theme = useTheme();
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const logosContainerRef = useRef(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Section animation
      gsap.fromTo(sectionRef.current,
        {
          y: 100,
          opacity: 0
        },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          }
        }
      );

      // Title animation
      gsap.fromTo(titleRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          delay: 0.3,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          }
        }
      );

      // Continuous horizontal scroll animation
      if (logosContainerRef.current) {
        const logos = logosContainerRef.current;
        const totalWidth = logos.scrollWidth;
        
        gsap.to(logos, {
          x: -totalWidth / 2,
          duration: 20,
          ease: "none",
          repeat: -1,
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [isMounted]);

  const clients = [
    { logo: client1 },
    { logo: client2 },
    { logo: client3 },
    { logo: client4 },
    { logo: client5 },
    { logo: client6 },
    { logo: client7 },
    { logo: client8 },
    { logo: client9 },
    { logo: client10 },
    { logo: client11 },
    { logo: client12 },
    { logo: client13 },
  ];

  // Duplicate the clients array to create seamless loop
  const duplicatedClients = [...clients, ...clients, ...clients];

  return (
    <Box 
      ref={sectionRef}
      id="clients"
      sx={{
        position: 'relative',
        minHeight: '50vh',
        display: 'flex',
        alignItems: 'center',
        py: 8,
        background: '#000000',
      }}
    >
      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Typography
            ref={titleRef}
            variant="h2"
            sx={{
              fontWeight: 800,
              color: 'primary.main',
              mb: 2,
              fontSize: { xs: '2rem', md: '2.5rem' },
              fontFamily: '"Manrope", "Helvetica", "Arial", sans-serif',
              letterSpacing: '-0.02em',
            }}
          >
            Our Valued Clients
          </Typography>
          <Typography
            variant="h6"
            sx={{
              color: 'primary.main',
              maxWidth: '600px',
              mx: 'auto',
              fontSize: { xs: '0.9rem', md: '1.1rem' },
              lineHeight: 1.6,
              opacity: 0.9,
              fontFamily: '"Manrope", "Helvetica", "Arial", sans-serif',
              fontWeight: 500,
            }}
          >
            Trusted by leading companies and organizations across various industries
          </Typography>
        </Box>

        {/* Continuous Horizontal Scroll Container */}
        <Box sx={{ position: 'relative', overflow: 'hidden' }}>
          <Box 
            ref={logosContainerRef}
            sx={{ 
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              width: 'max-content',
            }}
          >
            {duplicatedClients.map((client, index) => (
              <Box
                key={index}
                sx={{
                  width: '180px',
                  height: '120px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'scale(1.15)',
                  }
                }}
              >
                <img 
                  src={client.logo} 
                  alt={`Client ${index + 1}`}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    // Removed the white filter to show original logo colors
                  }}
                />
              </Box>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Clients;