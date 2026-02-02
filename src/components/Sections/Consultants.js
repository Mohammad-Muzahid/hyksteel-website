import React, { useRef, useEffect, useState } from 'react';
import { Box, Container, Typography, useTheme } from '@mui/material';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Import all consultant logos
import consultant1 from '../../assets/consultant1.png';
import consultant2 from '../../assets/consultant2.png';
import consultant3 from '../../assets/consultant3.png';
import consultant4 from '../../assets/consultant4.png';
import consultant5 from '../../assets/consultant5.png';
import consultant6 from '../../assets/consultant6.png';
import consultant7 from '../../assets/consultant7.png';
import consultant8 from '../../assets/consultant8.png';
import consultant9 from '../../assets/consultant9.png';
import consultant10 from '../../assets/consultant10.png';
import consultant11 from '../../assets/consultant11.png';
import consultant12 from '../../assets/consultant12.png';
import consultant13 from '../../assets/consultant13.png';
import consultant14 from '../../assets/consultant14.png';
import consultant15 from '../../assets/consultant15.png';
import consultant16 from '../../assets/consultant16.png';
import consultant17 from '../../assets/consultant17.png';

gsap.registerPlugin(ScrollTrigger);

const Consultants = () => {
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
      // Section animation - removed reverse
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
            toggleActions: 'play none none none', // Removed reverse
          }
        }
      );

      // Title animation - removed reverse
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
            toggleActions: 'play none none none', // Removed reverse
          }
        }
      );

      // Continuous horizontal scroll animation
      if (logosContainerRef.current) {
        const logos = logosContainerRef.current;
        const totalWidth = logos.scrollWidth;
        
        gsap.to(logos, {
          x: -totalWidth / 2,
          duration: 25,
          ease: "none",
          repeat: -1,
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [isMounted]);

  const consultants = [
    { logo: consultant1 },
    { logo: consultant2 },
    { logo: consultant3 },
    { logo: consultant4 },
    { logo: consultant5 },
    { logo: consultant6 },
    { logo: consultant7 },
    { logo: consultant8 },
    { logo: consultant9 },
    { logo: consultant10 },
    { logo: consultant11 },
    { logo: consultant12 },
    { logo: consultant13 },
    { logo: consultant14 },
    { logo: consultant15 },
    { logo: consultant16 },
    { logo: consultant17 }
  ];

  // Duplicate the consultants array to create seamless loop
  const duplicatedConsultants = [...consultants, ...consultants, ...consultants];

  return (
    <Box 
      ref={sectionRef}
      id="consultants"
      sx={{
        position: 'relative',
        minHeight: '50vh',
        display: 'flex',
        alignItems: 'center',
        py: 8,
        background: '#FFFFFF', // White background
      }}
    >
      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Typography
            ref={titleRef}
            variant="h2"
            sx={{
              fontWeight: 800,
              color: 'black', // Changed to black
              mb: 2,
              fontSize: { xs: '2rem', md: '2.5rem' },
              fontFamily: '"Manrope", "Helvetica", "Arial", sans-serif',
              letterSpacing: '-0.02em',
            }}
          >
            Our Valued Consultants
          </Typography>
          <Typography
            variant="h6"
            sx={{
              color: 'text.secondary', // Changed to dark gray
              maxWidth: '600px',
              mx: 'auto',
              fontSize: { xs: '0.9rem', md: '1.1rem' },
              lineHeight: 1.6,
              opacity: 0.9,
              fontFamily: '"Manrope", "Helvetica", "Arial", sans-serif',
              fontWeight: 500,
            }}
          >
            Collaborating with industry-leading experts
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
            {duplicatedConsultants.map((consultant, index) => (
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
                  src={consultant.logo} 
                  alt={`Consultant ${index + 1}`}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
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

export default Consultants;