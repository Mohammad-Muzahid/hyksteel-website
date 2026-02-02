import React, { useEffect, useRef, useState } from 'react';
import { Box, Typography } from '@mui/material';
import { gsap } from 'gsap';

const SplashScreen = () => {
  const textRef = useRef(null);
  const subtitleRef = useRef(null);
  const videoRef = useRef(null);
  const [videoLoaded, setVideoLoaded] = useState(false);

  useEffect(() => {
    // Start animations when video is loaded
    if (videoLoaded) {
      const tl = gsap.timeline();

      // Main text animation - Zoom in from center
      tl.fromTo(textRef.current,
        { 
          scale: 0,
          opacity: 0,
          rotationX: 90,
          transformOrigin: "center center"
        },
        { 
          scale: 1,
          opacity: 1,
          rotationX: 0,
          duration: 2,
          ease: "back.out(1.7)"
        }
      )

      // Subtitle animation - Fade in from below
      .fromTo(subtitleRef.current,
        { 
          opacity: 0,
          y: 50,
          scale: 0.8
        },
        { 
          opacity: 0.8,
          y: 0,
          scale: 1,
          duration: 1.5,
          ease: "power2.out"
        },
        "-=1" // Overlap with previous animation
      )

      // Add continuous subtle animations
      .to(textRef.current, {
        y: -10,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      }, "-=1")

      .to(subtitleRef.current, {
        opacity: 1,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      }, "-=2");
    }
  }, [videoLoaded]);

  const handleVideoLoad = () => {
    setVideoLoaded(true);
  };

  return (
    <Box
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundColor: '#000000',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
        overflow: 'hidden',
        fontFamily: '"Manrope", sans-serif',
      }}
    >
      {/* Your Video Background */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        onLoadedData={handleVideoLoad}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: 1,
        }}
      >
        <source src="/videos/sparkling-ring.mp4" type="video/mp4" />
        <source src="/videos/sparkling-ring.webm" type="video/webm" />
        {/* Fallback if video doesn't load */}
        Your browser does not support the video tag.
      </video>

      {/* Dark Overlay for better text readability */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'radial-gradient(circle, transparent 0%, rgba(0,0,0,0.7) 100%)',
          zIndex: 2,
        }}
      />

      {/* Text Container */}
      <Box
        sx={{
          position: 'relative',
          zIndex: 3,
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: { xs: 1, md: 2 },
          padding: '20px',
        }}
      >
        {/* Main Company Name */}
        <Typography
          ref={textRef}
          variant="h1"
          sx={{
            color: '#FFFFFF',
            fontSize: { 
              xs: '2.5rem', 
              sm: '3.5rem', 
              md: '4.5rem', 
              lg: '5.5rem',
              xl: '6rem'
            },
            fontWeight: 900,
            textShadow: `
              0 0 30px rgba(255, 215, 0, 0.8),
              0 0 60px rgba(255, 215, 0, 0.6),
              0 0 90px rgba(255, 215, 0, 0.4),
              0 0 120px rgba(255, 215, 0, 0.2)
            `,
            letterSpacing: { xs: '0.1em', md: '0.2em' },
            margin: 0,
            padding: 0,
            lineHeight: 1,
            background: 'linear-gradient(180deg, #FFFFFF 0%, #FFD700 30%, #FFA500 70%, #FF8C00 100%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            filter: 'drop-shadow(0 0 20px rgba(255, 215, 0, 0.5))',
            textTransform: 'uppercase',
            transform: 'translateZ(0)', // Hardware acceleration
          }}
        >
          HYK STEEL
        </Typography>

        {/* Subtitle */}
        <Typography
          ref={subtitleRef}
          variant="h6"
          sx={{
            color: 'rgba(255, 255, 255, 0.9)',
            fontSize: { 
              xs: '0.8rem', 
              sm: '1rem', 
              md: '1.2rem', 
              lg: '1.4rem' 
            },
            fontWeight: 300,
            letterSpacing: { xs: '0.2em', md: '0.3em' },
            textTransform: 'uppercase',
            margin: 0,
            padding: 0,
            lineHeight: 1.2,
            textShadow: `
              0 0 15px rgba(255, 215, 0, 0.6),
              0 0 30px rgba(255, 215, 0, 0.4),
              0 0 45px rgba(255, 215, 0, 0.2)
            `,
            opacity: 0.8,
            fontStyle: 'italic',
          }}
        >
          Construction and Contracting
        </Typography>
      </Box>

      {/* Loading indicator */}
      {!videoLoaded && (
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            color: '#FFD700',
            fontSize: '1.2rem',
            zIndex: 4,
          }}
        >
          Loading...
        </Box>
      )}
    </Box>
  );
};

export default SplashScreen;