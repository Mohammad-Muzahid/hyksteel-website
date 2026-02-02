import React, { useEffect, useRef, useState } from 'react';
import { Box, Container, Typography, IconButton, Grid, useTheme } from '@mui/material';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { homeContent } from '../../content/homeContent';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useNavigate } from 'react-router-dom';

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const ServicesScreen = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const titleLayerRef = useRef(null);
  const servicesRef = useRef([]);
  const contentLayerRef = useRef(null);
  const [isMounted, setIsMounted] = useState(false);

  // ================================
  // CUSTOMIZATION SETTINGS - MODIFY THESE VALUES FOR FUTURE CHANGES
  // ================================
  const circleSettings = {
    // Main circles settings
    totalCircles: 35, // Change this to increase/decrease number of circles
    minSize: 400,      // Minimum circle size in pixels
    maxSize: 800,     // Maximum circle size in pixels
    minOpacity: 0.1, // Minimum opacity (0.01 - 0.1 recommended)
    maxOpacity: 0.8, // Maximum opacity (0.05 - 0.15 recommended)
    
    // Sparkle circles settings
    totalSparkles: 18,
    sparkleSize: 120,  // Sparkle circle size in pixels
    sparkleOpacity: 0.4, // Sparkle opacity
    
    // Animation settings
    minDuration: 20,  // Minimum animation duration in seconds
    maxDuration: 45,  // Maximum animation duration in seconds
  };

  // Four services including Testing & Quality Assurance
  const services = [
    {
      id: 1,
      image: "/images/Design-engineer.png",
      title: "Design & Engineering",
      description: "Our comprehensive design and engineering services provide innovative structural solutions tailored to your specific requirements. We combine advanced technology with engineering expertise to deliver safe, efficient, and cost-effective designs.",
      features: [
        "3D Modeling & BIM Integration",
        "Structural Analysis & Calculations",
        "Custom Design Solutions",
        "Code Compliance & Regulations",
        "Technical Documentation"
      ],
      specifications: {
        "Software": "Tekla, AutoCAD, STAAD.PRO, ETABS, SAP2000",
        "Standards": "AISC, ASCE, IBC, EN, ASTM",
        "Team": "Licensed Professional Engineers"
      }
    },
    {
      id: 2,
      image: "/images/fabrication-1.png",
      title: "Fabrication Management",
      description: "State-of-the-art fabrication management ensuring precision and quality in every steel component. Our fabrication processes adhere to the highest industry standards with rigorous quality control.",
      features: [
        "Precision Cutting & Welding",
        "Quality Control & Testing",
        "Material Management",
        "Shop Drawing Review",
        "Fabrication Scheduling"
      ],
      specifications: {
        "Facility": "50,000 sq ft Modern Plant",
        "Capacity": "500 Tons Monthly",
        "Technology": "CNC Machining & Robotics"
      }
    },
    {
      id: 3,
      image: "/images/site-erection.png",
      title: "Site Execution",
      description: "Professional site execution services with experienced teams ensuring safe and efficient construction processes. We manage all aspects of on-site operations with precision and expertise.",
      features: [
        "Erection Planning & Coordination",
        "Safety Management Systems",
        "Equipment & Crew Management",
        "Progress Monitoring & Reporting",
        "Quality Assurance on Site"
      ],
      specifications: {
        "Crew Size": "40+ Skilled Workers",
        "Equipment": "Cranes, Lifts, Specialized Tools",
        "Safety": "OSHA Compliant Procedures"
      }
    },
    {
      id: 4,
      image: "/images/testing.png",
      title: "Testing & Quality Assurance",
      description: "Comprehensive testing and quality assurance services to ensure the highest standards of structural integrity and safety. Our rigorous testing protocols guarantee that every project meets or exceeds industry requirements.",
      features: [
        "Non-Destructive Testing (NDT)",
        "Material Quality Verification",
        "Welding Quality Inspection",
        "Structural Integrity Testing",
        "Compliance Certification"
      ],
      specifications: {
        "Testing Methods": "UT, RT, MT, PT, Visual Inspection",
        "Standards": "AWS, ASME, ASTM, ISO 9001",
        "Certification": "NADCAP, ISO Certified"
      }
    }
  ];

  useEffect(() => {
    setIsMounted(true);
    
    // Cleanup function to kill all GSAP animations on unmount
    return () => {
      if (ScrollTrigger) {
        ScrollTrigger.getAll().forEach(trigger => trigger.kill());
      }
    };
  }, []);

  useEffect(() => {
    if (!isMounted) return;

    const ctx = gsap.context(() => {
      // Kill any existing ScrollTriggers to prevent conflicts
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());

      // Initial title layer position - full screen
      gsap.set(titleLayerRef.current, {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000 // Increased z-index to ensure it's above everything
      });

      // Initial content layer position - starts at bottom of screen
      gsap.set(contentLayerRef.current, {
        position: 'relative',
        top: '100vh',
        opacity: 0,
        zIndex: 1 // Lower z-index than title layer
      });

      // Title and subtitle fade in animation
      const tl = gsap.timeline();
      tl.fromTo(titleRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
      )
      .fromTo(subtitleRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
        "-=0.5"
      );

      // Auto drag up animation after 1 second
      tl.to(titleLayerRef.current, {
        height: '25vh',
        duration: 1.2,
        ease: "power2.inOut",
        delay: 1
      }, "+=0.5")
      .to(contentLayerRef.current, {
        top: '25vh',
        opacity: 1,
        duration: 1.2,
        ease: "power2.inOut",
      }, "<")

      // After drag up animation, set up scroll triggers
      .call(() => {
        // Refresh ScrollTrigger to recalculate positions
        ScrollTrigger.refresh();

        // Service items animation with parallax effect - OPTIMIZED
        servicesRef.current.forEach((service, index) => {
          if (service) {
            // Text content animation - SIMPLIFIED for better performance
            const textElements = service.querySelectorAll('.service-text-content > *');
            gsap.fromTo(textElements,
              {
                opacity: 0,
                x: index % 2 === 0 ? 50 : -50
              },
              {
                opacity: 1,
                x: 0,
                duration: 0.8,
                stagger: 0.1, // Reduced stagger for faster animation
                ease: "power2.out", // Simpler easing for better performance
                scrollTrigger: {
                  trigger: service,
                  start: "top 85%", // Adjusted start point for smoother trigger
                  end: "bottom 15%",
                  toggleActions: "play none none reverse",
                  markers: false, // Ensure markers are off
                }
              }
            );

            // Image animation - OPTIMIZED
            const imageElement = service.querySelector('.service-image');
            if (imageElement) {
              gsap.fromTo(imageElement,
                {
                  opacity: 0,
                  x: index % 2 === 0 ? -50 : 50,
                  scale: 0.8
                },
                {
                  opacity: 1,
                  x: 0,
                  scale: 1,
                  duration: 0.8, // Reduced duration
                  ease: "power2.out", // Simpler easing
                  scrollTrigger: {
                    trigger: service,
                    start: "top 85%",
                    end: "bottom 15%",
                    toggleActions: "play none none reverse",
                    markers: false,
                  }
                }
              );
            }
          }
        });
      });

    }, sectionRef);

    return () => ctx.revert();
  }, [isMounted]);

  const addToServicesRef = (el) => {
    if (el && !servicesRef.current.includes(el)) {
      servicesRef.current.push(el);
    }
  };

  // Function to generate random positions
  const getRandomPosition = (index, total) => {
    // More random distribution with some clustering
    const cluster = index % 4;
    const baseTop = (cluster * 25) + (Math.random() * 20);
    const baseLeft = (index * 3) + (Math.random() * 15);
    
    return {
      top: `${baseTop % 100}%`,
      left: `${baseLeft % 100}%`,
    };
  };

  // Fixed back button handler - with multiple fallback options
  const handleBackClick = () => {
    console.log('Back button clicked'); // Debug log
    
    // Try multiple navigation methods
    try {
      // Method 1: React Router navigation (primary)
      navigate('/');
    } catch (error) {
      console.log('React Router navigation failed, trying window.location:', error);
      
      // Method 2: Window location fallback
      try {
        window.location.href = '/';
      } catch (fallbackError) {
        console.log('Window location failed, trying history back:', fallbackError);
        
        // Method 3: History back fallback
        window.history.back();
      }
    }
  };

  if (!isMounted) {
    return (
      <Box 
        sx={{ 
          minHeight: '100vh',
          background: '#000000',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <Typography color="primary.main">Loading Services...</Typography>
      </Box>
    );
  }

  return (
    <Box 
      ref={sectionRef}
      id="services-screen"
      sx={{ 
        position: 'relative',
        minHeight: '100vh',
        overflow: 'auto',
        background: '#000000',
        // Improved scrolling performance
        willChange: 'auto',
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
      }}
    >
      {/* Layer 1: Title Layer - Starts full screen, then drags up to 25vh */}
      <Box
        ref={titleLayerRef}
        sx={{
          background: '#000000',
          py: { xs: 4, md: 12 },
          zIndex: 1000, // Increased z-index
          // Improved performance
          willChange: 'transform, height',
          pointerEvents: 'auto', // Ensure click events work
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'linear-gradient(135deg, rgba(255,215,0,0.1) 0%, transparent 50%)',
            pointerEvents: 'none', // Don't block clicks on the pseudo-element
          }
        }}
      >
        <Container maxWidth="xl" sx={{ 
          position: 'relative', 
          zIndex: 1001, // Higher than title layer
          pointerEvents: 'auto', // Ensure click events work in container
        }}>
          {/* Back Button - RESPONSIVE SIZE */}
          <IconButton
            onClick={handleBackClick}
            sx={{
              color: 'secondary.main',
              position: 'absolute',
              top: { 
                xs: 8,   // Smaller top spacing on mobile
                sm: 12,  // Medium spacing on small tablets
                md: 20,  // Standard spacing on tablets
                lg: 30,  // Larger spacing on desktop
                xl: 40   // Maximum spacing on large screens
              },
              left: { 
                xs: 8,   // Smaller left spacing on mobile
                sm: 12,  // Medium spacing on small tablets
                md: 20,  // Standard spacing on tablets
                lg: 30,  // Larger spacing on desktop
                xl: 40   // Maximum spacing on large screens
              },
              backgroundColor: 'rgba(0,0,0,0.7)',
              border: '2px solid rgba(255,215,0,0.5)',
              '&:hover': {
                backgroundColor: 'rgba(255, 215, 0, 0.2)',
                transform: 'scale(1.1)',
                border: '2px solid rgba(255,215,0,0.8)',
              },
              transition: 'all 0.3s ease',
              zIndex: 1002, // Highest z-index to ensure it's clickable
              pointerEvents: 'auto', // Explicitly enable pointer events
              // RESPONSIVE SIZE - Scales with screen size
              width: { 
                xs: 36,   // Smallest on mobile
                sm: 40,   // Slightly larger on small tablets
                md: 48,   // Standard on tablets
                lg: 52,   // Larger on desktop
                xl: 56    // Largest on big screens
              },
              height: { 
                xs: 36,   // Smallest on mobile
                sm: 40,   // Slightly larger on small tablets
                md: 48,   // Standard on tablets
                lg: 52,   // Larger on desktop
                xl: 56    // Largest on big screens
              },
              // Icon size scales proportionally
              '& svg': {
                fontSize: { 
                  xs: '1.2rem',  // Small icon on mobile
                  sm: '1.3rem',  // Medium on small tablets
                  md: '1.5rem',  // Standard on tablets
                  lg: '1.6rem',  // Larger on desktop
                  xl: '1.75rem'  // Largest on big screens
                }
              },
              // Touch-friendly size for mobile
              '@media (max-width: 480px)': {
                width: 40,
                height: 40,
                '& svg': {
                  fontSize: '1.3rem'
                }
              },
              // Extra small mobile optimization
              '@media (max-width: 360px)': {
                width: 34,
                height: 34,
                top: 6,
                left: 6,
                '& svg': {
                  fontSize: '1.1rem'
                }
              }
            }}
            component="button" // Explicitly set as button
            type="button" // Explicitly set type
          >
            <ArrowBackIcon />
          </IconButton>

          {/* Title Section */}
          <Box sx={{ 
            textAlign: 'center', 
            mb: { xs: 2, md: 4 },
            pointerEvents: 'none', // Don't block clicks on text area
            '& *': {
              pointerEvents: 'none', // Ensure all text elements don't block clicks
            }
          }}>
            <Typography
              ref={titleRef}
              variant="h1"
              sx={{
                fontWeight: 900,
                color: 'primary.main',
                mb: { xs: 2, md: 3 },
                fontSize: { xs: '2rem', sm: '2.5rem', md: '4.5rem' },
                fontFamily: '"Manrope", "Helvetica", "Arial", sans-serif',
                letterSpacing: '-0.03em',
                lineHeight: 1.1,
                textShadow: '0 4px 20px rgba(255,215,0,0.3)',
              }}
            >
              OUR <Box component="span" sx={{ color: 'secondary.main' }}>SERVICES</Box>
            </Typography>
            <Typography
              ref={subtitleRef}
              variant="h5"
              sx={{
                color: 'primary.main',
                maxWidth: '600px',
                mx: 'auto',
                fontSize: { xs: '0.9rem', sm: '1rem', md: '1.4rem', lg: '1.1rem' },
                lineHeight: 1.6,
                opacity: 0.9,
                fontFamily: '"Manrope", "Helvetica", "Arial", sans-serif',
                fontWeight: 500,
                px: { xs: 2, md: 0 },
              }}
            >
              {homeContent?.services?.subtitle || 'Comprehensive steel structure solutions from design to execution'}
            </Typography>
          </Box>
        </Container>
      </Box>

      {/* Layer 2: Scrollable Services Content with White Background and Animated Yellow Circles */}
      <Box
        ref={contentLayerRef}
        sx={{
          background: '#FFFFFF',
          position: 'relative',
          minHeight: 'auto',
          pt: { xs: 4, md: 12 },
          pb: { xs: 8, md: 12 },
          overflow: 'hidden',
          // Improved scrolling performance
          willChange: 'auto',
          transform: 'translateZ(0)',
          zIndex: 1, // Lower than title layer
        }}
      >
        {/* Enhanced Animated Yellow Circles Background - OPTIMIZED */}
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            overflow: 'hidden',
            zIndex: 0,
            pointerEvents: 'none',
            // Performance optimization
            transform: 'translateZ(0)',
            willChange: 'transform',
          }}
        >
          {/* Main gradient circles with increased size and random placement */}
          {[...Array(circleSettings.totalCircles)].map((_, index) => {
            const size = circleSettings.minSize + (index % 8) * 15;
            const opacity = circleSettings.minOpacity + (index % 6) * 0.01;
            const duration = circleSettings.minDuration + (index % 10) * 2.5;
            const delay = (index * 1.2) % 25;
            const position = getRandomPosition(index, circleSettings.totalCircles);
            
            return (
              <Box
                key={index}
                className="animated-circle"
                sx={{
                  position: 'absolute',
                  borderRadius: '50%',
                  background: `radial-gradient(circle, 
                    rgba(255,215,0,${opacity}) 0%, 
                    rgba(255,193,7,${opacity * 0.7}) 30%, 
                    rgba(255,152,0,${opacity * 0.3}) 70%, 
                    transparent 100%)`,
                  animation: `floatRotate ${duration}s ease-in-out infinite`,
                  animationDelay: `${delay}s`,
                  top: position.top,
                  left: position.left,
                  width: `${size}px`,
                  height: `${size}px`,
                  display: { xs: index < 20 ? 'block' : 'none', md: 'block' },
                  filter: 'blur(1.5px)',
                  transform: 'rotate(0deg)',
                  // Performance optimization
                  willChange: 'transform, opacity',
                  backfaceVisibility: 'hidden',
                }}
              />
            );
          })}

          {/* Additional sparkle circles - OPTIMIZED */}
          {[...Array(circleSettings.totalSparkles)].map((_, index) => {
            const position = getRandomPosition(index + circleSettings.totalCircles, circleSettings.totalSparkles);
            
            return (
              <Box
                key={`sparkle-${index}`}
                className="sparkle-circle"
                sx={{
                  position: 'absolute',
                  borderRadius: '50%',
                  background: `radial-gradient(circle, 
                    rgba(255,255,255,0.9) 0%, 
                    rgba(255,215,0,0.7) 50%, 
                    transparent 100%)`,
                  animation: `sparklePulse ${4 + (index % 5)}s ease-in-out infinite`,
                  animationDelay: `${(index * 0.5) % 6}s`,
                  width: `${circleSettings.sparkleSize}px`,
                  height: `${circleSettings.sparkleSize}px`,
                  top: position.top,
                  left: position.left,
                  filter: 'blur(0.8px)',
                  opacity: circleSettings.sparkleOpacity,
                  display: { xs: index < 12 ? 'block' : 'none', md: 'block' },
                  // Performance optimization
                  willChange: 'transform, opacity',
                }}
              />
            );
          })}
        </Box>

        <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
          {services.map((service, index) => (
            <Box
              key={service.id}
              ref={addToServicesRef}
              sx={{
                mb: { xs: 8, md: 16 },
                minHeight: { xs: 'auto', md: '80vh' },
                display: 'flex',
                alignItems: 'center',
                // Performance optimization
                willChange: 'auto',
                '&:last-child': {
                  mb: 0
                }
              }}
            >
              {/* For Testing & Quality Assurance (4th service), reverse the order */}
              <Grid container spacing={4} alignItems="center" sx={{
                flexDirection: service.id === 4 ? 'row-reverse' : index % 2 === 0 ? 'row' : 'row-reverse'
              }}>
                {/* Image Column */}
                <Grid item xs={12} md={6}>
                  <Box
                    className="service-image"
                    sx={{
                      height: { xs: '300px', md: '500px' },
                      borderRadius: '20px',
                      overflow: 'hidden',
                      boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                      backgroundImage: `url(${service.image})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      backgroundRepeat: 'no-repeat',
                      position: 'relative',
                      // Performance optimization
                      transform: 'translateZ(0)',
                      '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: 'linear-gradient(135deg, rgba(255,215,0,0.1) 0%, transparent 50%)',
                      }
                    }}
                  />
                </Grid>

                {/* Content Column */}
                <Grid item xs={12} md={6}>
                  <Box className="service-text-content" sx={{ pt: { xs: 4, md: 0 } }}>
                    <Typography
                      variant="h2"
                      sx={{
                        fontWeight: 800,
                        color: '#000000',
                        mb: { xs: 2, md: 3 },
                        fontSize: { xs: '1.8rem', sm: '2.2rem', md: '3rem' },
                        fontFamily: '"Manrope", "Helvetica", "Arial", sans-serif',
                        lineHeight: 1.1,
                      }}
                    >
                      {service.title}
                    </Typography>

                    <Typography
                      variant="h6"
                      sx={{
                        color: '#666666',
                        lineHeight: 1.8,
                        mb: { xs: 3, md: 4 },
                        fontSize: { xs: '0.9rem', md: '1.1rem' },
                        fontFamily: '"Manrope", "Helvetica", "Arial", sans-serif',
                        fontWeight: 500,
                      }}
                    >
                      {service.description}
                    </Typography>

                    {/* Key Features */}
                    <Box sx={{ mb: { xs: 3, md: 4 } }}>
                      <Typography
                        variant="h5"
                        sx={{
                          fontWeight: 700,
                          color: '#000000',
                          mb: { xs: 2, md: 3 },
                          fontSize: { xs: '1.1rem', md: '1.3rem' },
                          fontFamily: '"Manrope", "Helvetica", "Arial", sans-serif',
                        }}
                      >
                        Key Features
                      </Typography>
                      {service.features.map((feature, featureIndex) => (
                        <Box
                          key={featureIndex}
                          sx={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            mb: { xs: 1.5, md: 2 },
                            padding: '4px 0',
                          }}
                        >
                          <Box
                            sx={{
                              color: '#FFD700',
                              fontSize: { xs: '1rem', md: '1.2rem' },
                              mr: 2,
                              mt: '2px',
                              flexShrink: 0,
                            }}
                          >
                            ✓
                          </Box>
                          <Typography
                            variant="body1"
                            sx={{
                              color: '#333333',
                              fontWeight: 500,
                              fontFamily: '"Manrope", "Helvetica", "Arial", sans-serif',
                              lineHeight: 1.6,
                              fontSize: { xs: '0.85rem', md: '1rem' },
                            }}
                          >
                            {feature}
                          </Typography>
                        </Box>
                      ))}
                    </Box>

                    {/* Specifications */}
                    <Box sx={{ mb: { xs: 2, md: 0 } }}>
                      <Typography
                        variant="h5"
                        sx={{
                          fontWeight: 700,
                          color: '#000000',
                          mb: { xs: 2, md: 3 },
                          fontSize: { xs: '1.1rem', md: '1.3rem' },
                          fontFamily: '"Manrope", "Helvetica", "Arial", sans-serif',
                        }}
                      >
                        Specifications
                      </Typography>
                      <Grid container spacing={1.5}>
                        {Object.entries(service.specifications).map(([key, value], specIndex) => (
                          <Grid item xs={12} sm={6} key={specIndex}>
                            <Box
                              sx={{
                                padding: { xs: '10px 12px', md: '12px 16px' },
                                backgroundColor: 'rgba(255,215,0,0.05)',
                                borderRadius: '8px',
                                border: '1px solid rgba(255,215,0,0.1)',
                                mb: { xs: 1, md: 0 },
                              }}
                            >
                              <Typography
                                variant="body2"
                                sx={{
                                  color: '#FFD700',
                                  fontWeight: 600,
                                  fontSize: { xs: '0.8rem', md: '0.9rem' },
                                  mb: 0.5,
                                  fontFamily: '"Manrope", "Helvetica", "Arial", sans-serif',
                                }}
                              >
                                {key}
                              </Typography>
                              <Typography
                                variant="body1"
                                sx={{
                                  color: '#333333',
                                  fontWeight: 500,
                                  fontSize: { xs: '0.8rem', md: '0.9rem' },
                                  fontFamily: '"Manrope", "Helvetica", "Arial", sans-serif',
                                }}
                              >
                                {value}
                              </Typography>
                            </Box>
                          </Grid>
                        ))}
                      </Grid>
                    </Box>
                  </Box>
                </Grid>
              </Grid>
            </Box>
          ))}
        </Container>

        {/* Enhanced CSS Animations */}
        <style jsx>{`
          @keyframes floatRotate {
            0% {
              transform: translateY(0px) rotate(0deg) scale(1);
              opacity: 0.02;
            }
            25% {
              transform: translateY(-30px) rotate(90deg) scale(1.08);
              opacity: 0.06;
            }
            50% {
              transform: translateY(-15px) rotate(180deg) scale(1.12);
              opacity: 0.04;
            }
            75% {
              transform: translateY(20px) rotate(270deg) scale(1.08);
              opacity: 0.07;
            }
            100% {
              transform: translateY(0px) rotate(360deg) scale(1);
              opacity: 0.02;
            }
          }

          @keyframes sparklePulse {
            0%, 100% {
              transform: scale(1);
              opacity: 0.3;
            }
            50% {
              transform: scale(1.4);
              opacity: 0.8;
            }
          }

          /* Performance optimizations */
          .animated-circle, .sparkle-circle {
            will-change: transform, opacity;
            backface-visibility: hidden;
            -webkit-backface-visibility: hidden;
          }
        `}</style>
      </Box>
    </Box>
  );
};

export default ServicesScreen;