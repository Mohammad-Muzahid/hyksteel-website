import React, { useEffect, useRef, useState } from 'react';
import { Box, Container, Typography, Grid, Card, CardContent, Button, useTheme, IconButton, Dialog } from '@mui/material';
import { gsap } from 'gsap';
import { homeContent } from '../../content/homeContent';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CloseIcon from '@mui/icons-material/Close';
import { useNavigate } from 'react-router-dom';

// Safe require function to handle missing images
const safeRequire = (path) => {
  try {
    return require(`../../assets/${path}`);
  } catch (error) {
    console.warn(`Image not found: ${path}`);
    return '';
  }
};

const ProjectsScreen = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const horizontalContainerRef = useRef(null);
  const detailsSectionRef = useRef(null);
  const galleryContainerRef = useRef(null);
  const [isMounted, setIsMounted] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryImages, setGalleryImages] = useState([]);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Sample project data with safe image imports
  const projects = [
    {
      id: 1,
      title: "La Tablita Restaurant",
      description: "Steel construction work for La Tablita Restaurant includes fabrication and installation of a spiral staircase, steel platform, and ceiling framework, ensuring structural strength, aesthetic appeal, and precise alignment as per design specifications.",
      image: safeRequire('la-tablita1.png'),
      category: "Restaurant",
      tonnage: "32 TONNES",
      location: "Dubai Creek Heights",
      status: "Completed",
      gallery: [
        safeRequire('la-tablita1.png'),
        safeRequire('la-tablita2.png'),
        safeRequire('la-tablita3.png'),
        safeRequire('la-tablita4.png'),
        safeRequire('la-tablita5.png'),
        safeRequire('la-tablita6.png'),
        safeRequire('la-tablita7.png'),
        safeRequire('la-tablita8.png'),
        safeRequire('la-tablita9.png'),
        safeRequire('la-tablita10.png'),
        safeRequire('la-tablita11.png'),
        safeRequire('la-tablita12.png'),
        safeRequire('la-tablita13.png'),
        safeRequire('la-tablita14.png'),
        safeRequire('la-tablita15.png'),
        safeRequire('la-tablita16.png')
      ]
    },
    {
      id: 2,
      title: "Golfville Residence",
      description: "Luxury residential complex with premium steel structures, featuring panoramic golf course views and sustainable design elements.",
      image: safeRequire('Golfville1.png'),
      category: "Residential",
      tonnage: "–––",
      location: "Dubai Hills Estate by Emaar",
      status: "Completed",
      gallery: [
        safeRequire('Golfville1.png'),
        safeRequire('Golfville2.png'),
        safeRequire('Golfville3.png'),
        safeRequire('Golfville4.png'),
        safeRequire('Golfville5.png'),
        safeRequire('Golfville6.png'),
        safeRequire('Golfville7.png')
      ]
    },
    {
      id: 3,
      title: "MV58 Jumeirah Bay",
      description: "Exclusive waterfront project utilizing advanced steel construction techniques for luxury villas with modern architectural design.",
      image: safeRequire('MV58-jumairah-bay1.png'),
      category: "Residential",
      tonnage: "–––",
      location: "Jumeirah Bay Island, Dubai",
      status: "Completed",
      gallery: [
        safeRequire('MV58-jumairah-bay1.png'),
        safeRequire('MV58-jumairah-bay2.png'),
        safeRequire('MV58-jumairah-bay3.png'),
        safeRequire('MV58-jumairah-bay4.png'),
        safeRequire('MV58-jumairah-bay5.png'),
        safeRequire('MV58-jumairah-bay6.png'),
        safeRequire('MV58-jumairah-bay7.png'),
        safeRequire('MV58-jumairah-bay8.png'),
        safeRequire('MV58-jumairah-bay9.png'),
        safeRequire('MV58-jumairah-bay10.png'),
        safeRequire('MV58-jumairah-bay11.png')
      ]
    },
    {
      id: 4,
      title: "Meet My Sweet Cafe",
      description: "Charming cafe project with intricate steel frameworks and cozy interior design, creating a warm and inviting atmosphere.",
      image: safeRequire('meet-my-sweet1.png'),
      category: "Commercial",
      tonnage: "14 TONNES",
      location: "Dubai Mall, Downtown Dubai",
      status: "Completed",
      gallery: [
        safeRequire('meet-my-sweet1.png'),
        safeRequire('meet-my-sweet2.png'),
        safeRequire('meet-my-sweet3.png')
      ]
    },
    {
      id: 5,
      title: "Lebanushi",
      description: "High-rise commercial tower featuring advanced steel framework for seismic resistance and modern architectural design.",
      image: safeRequire('lebanushi1.png'),
      category: "Commercial",
      tonnage: "18 TONNES",
      location: "Dubai Mall, Downtown Dubai",
      status: "Completed",
      gallery: [
        safeRequire('lebanushi1.png'),
        safeRequire('lebanushi2.png'),
        safeRequire('lebanushi3.png')
      ]
    },
    {
      id: 6,
      title: "Adhara Star Complex",
      description: "Mixed-use complex with spectacular steel structures creating iconic architectural statement and functional commercial spaces.",
      image: safeRequire('adhara-star1.png'),
      category: "Mixed-Use",
      tonnage: "80 TONNES",
      location: "Arjan, Dubai",
      status: "Completed",
      gallery: [
        safeRequire('adhara-star1.png'),
        safeRequire('adhara-star1A.png'),
        safeRequire('adhara-star2.png'),
        safeRequire('adhara-star3.png'),
        safeRequire('adhara-star4.png'),
        safeRequire('adhara-star5.png'),
        safeRequire('adhara-star6.png'),
        safeRequire('adhara-star7.png'),
        safeRequire('adhara-star8.png'),
        safeRequire('adhara-star9.png'),
        safeRequire('adhara-star10.png'),
        safeRequire('adhara-star11.png'),
        safeRequire('adhara-star12.png'),
        safeRequire('adhara-star13.png'),
        safeRequire('adhara-star14.png'),
        safeRequire('adhara-star15.png'),
        safeRequire('adhara-star16.png'),
        safeRequire('adhara-star17.png'),
        safeRequire('adhara-star18.png'),
        safeRequire('adhara-star19.png'),
        safeRequire('adhara-star20.png'),
        safeRequire('adhara-star21.png')
      ]
    },
    {
      id: 7,
      title: "Al Serh Residences",
      description: "Modern residential building featuring elegant steel structures and glass facades creating a professional workplace environment.",
      image: safeRequire('ASAK1.png'),
      category: "Commercial",
      tonnage: "70 TONNES",
      location: "JVC, Dubai",
      status: "Completed",
      gallery: [
        safeRequire('ASAK1.png'),
        safeRequire('ASAK2.png'),
        safeRequire('ASAK3.png'),
        safeRequire('ASAK4.png'),
        safeRequire('ASAK5.png'),
        safeRequire('ASAK6.png'),
        safeRequire('ASAK7.png'),
        safeRequire('ASAK8.png'),
        safeRequire('ASAK9.png'),
        safeRequire('ASAK10.png'),
        safeRequire('ASAK11.png'),
        safeRequire('ASAK12.png')
      ]
    },
    {
      id: 8,
      title: "Millennium Plaza",
      description: "Large commercial plaza with innovative steel roofing system providing column-free interior space for optimal retail experience.",
      image: safeRequire('millennium-plaza1.png'),
      category: "Commercial",
      tonnage: "120 TONNES",
      location: "Trade Centre First, Dubai",
      status: "Completed",
      gallery: [
        safeRequire('millennium-plaza1.png'),
        safeRequire('millennium-plaza2.png'),
        safeRequire('millennium-plaza3.png'),
        safeRequire('millennium-plaza4.png')
      ]
    },
    {
      id: 9,
      title: "Cloud Tower Residence",
      description: "Luxury residential tower with premium steel framework featuring sustainable design and panoramic city views.",
      image: safeRequire('cloudtower1.png'),
      category: "Residential",
      tonnage: "–––",
      location: "Jumeirah Village Triangle, Dubai",
      status: "Completed",
      gallery: [
        safeRequire('cloudtower1.png'),
        safeRequire('cloudtower2.png'),
        safeRequire('cloudtower3.png')
      ]
    },
    {
      id: 10,
      title: "Nad Al Sheba Villa Complex",
      description: "Exclusive villa complex with specialized steel structures designed for luxury living and modern amenities.",
      image: safeRequire('nad-al-sheba1.png'),
      category: "Residential",
      tonnage: "14 TONNES",
      location: "Nad Al Sheba 3, Dubai",
      status: "Completed",
      gallery: [
        safeRequire('nad-al-sheba1.png'),
        safeRequire('nad-al-sheba2.png'),
        safeRequire('nad-al-sheba3.png'),
        safeRequire('nad-al-sheba4.png')
      ]
    },
    {
      id: 11,
      title: "Nibras International School",
      description: "Modern educational facility with sustainable steel construction focusing on natural lighting and energy efficiency.",
      image: safeRequire('nibras-international-school1.png'),
      category: "Education",
      tonnage: "70 TONNES",
      location: "Dubai Investment Park 1, Dubai",
      status: "Completed",
      gallery: [
        safeRequire('nibras-international-school1.png'),
        safeRequire('nibras-international-school2.png'),
        safeRequire('nibras-international-school3.png'),
        safeRequire('nibras-international-school4.png'),
        safeRequire('nibras-international-school5.png'),
        safeRequire('nibras-international-school6.png')
      ]
    },
    {
      id: 12,
      title: "Al Layan Commercial Complex",
      description: "Large-scale commercial complex with advanced steel frameworks and modern architectural elements for retail and office spaces.",
      image: safeRequire('al-layan1.png'),
      category: "Commercial",
      tonnage: "110 TONNES",
      location: "Industrial City, Dubai",
      status: "Completed",
      gallery: [
        safeRequire('al-layan1.png'),
        safeRequire('al-layan2.png'),
        safeRequire('al-layan3.png'),
        safeRequire('al-layan4.png'),
        safeRequire('al-layan5.png'),
        safeRequire('al-layan6.png'),
        safeRequire('al-layan7.png'),
        safeRequire('al-layan8.png')
      ]
    },
    {
      id: 13,
      title: "Pier 8",
      description: "Iconic marina-facing tower with complex steel structures supporting multi-level residential and commercial spaces.",
      image: safeRequire('dubai-marina1.png'),
      category: "Mixed-Use",
      tonnage: "–––",
      location: "Dubai Marina, Dubai",
      status: "Completed",
      gallery: [
        safeRequire('dubai-marina1.png'),
        safeRequire('dubai-marina2.png'),
        safeRequire('dubai-marina3.png')
      ]
    }
  ];

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;

    const ctx = gsap.context(() => {
      // Main title animation
      gsap.fromTo(titleRef.current,
        { opacity: 0, y: 50 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 1, 
          ease: "power3.out",
        }
      );

      // Subtitle animation
      gsap.fromTo(subtitleRef.current,
        { opacity: 0, y: 30 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.8, 
          ease: "power3.out",
        }
      );

    }, sectionRef);

    return () => ctx.revert();
  }, [isMounted]);

  // Scroll functions for horizontal container
  const scrollHorizontal = (direction) => {
    const container = horizontalContainerRef.current;
    if (!container) return;

    const scrollAmount = 300;
    const newScrollLeft = direction === 'left' 
      ? container.scrollLeft - scrollAmount
      : container.scrollLeft + scrollAmount;

    container.scrollTo({
      left: newScrollLeft,
      behavior: 'smooth'
    });
  };

  // Update scroll button states
  const updateScrollButtons = () => {
    const container = horizontalContainerRef.current;
    if (!container) return;

    setCanScrollLeft(container.scrollLeft > 0);
    setCanScrollRight(
      container.scrollLeft < container.scrollWidth - container.clientWidth - 10
    );
  };

  useEffect(() => {
    const container = horizontalContainerRef.current;
    if (container) {
      container.addEventListener('scroll', updateScrollButtons);
      updateScrollButtons();
      
      return () => {
        container.removeEventListener('scroll', updateScrollButtons);
      };
    }
  }, [isMounted]);

  const scrollToDetails = () => {
    if (detailsSectionRef.current) {
      detailsSectionRef.current.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  const handleProjectClick = (index) => {
    setActiveProject(index);
    
    setTimeout(() => {
      scrollToDetails();
    }, 100);
  };

  const navigateProjects = (direction) => {
    if (activeProject === null) return;
    
    let newIndex;
    if (direction === 'next') {
      newIndex = Math.min(activeProject + 1, projects.length - 1);
    } else {
      newIndex = Math.max(activeProject - 1, 0);
    }
    setActiveProject(newIndex);
  };

  // Gallery functions
  const handleOpenGallery = () => {
    if (activeProject !== null) {
      setGalleryImages(projects[activeProject]?.gallery || []);
      setGalleryOpen(true);
    }
  };

  const handleCloseGallery = () => {
    setGalleryOpen(false);
    setGalleryImages([]);
  };

  const handleImageClick = () => {
    handleOpenGallery();
  };

  if (!isMounted) {
    return (
      <Box 
        sx={{ 
          minHeight: '100vh',
          background: '#FFFFFF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <Typography color="text.primary">Loading Projects...</Typography>
      </Box>
    );
  }

  return (
    <Box 
      ref={sectionRef}
      id="projects-screen"
      sx={{ 
        position: 'relative',
        minHeight: '100vh',
        overflow: 'hidden',
        background: '#FFFFFF',
      }}
    >
      {/* Back Button */}
      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate('/')}
          sx={{
            color: 'black',
            mb: 3,
            mt: 3,
            fontWeight: 600,
            border: '1px solid rgba(0,0,0,0.2)',
            '&:hover': {
              backgroundColor: 'rgba(0, 0, 0, 0.04)',
            }
          }}
        >
          Back to Home
        </Button>

        {/* Main Title Section */}
        <Box sx={{ textAlign: 'center', mb: 4, mt: 2 }}>
          <Typography
            ref={titleRef}
            variant="h1"
            sx={{
              fontWeight: 900,
              color: 'black',
              mb: 2,
              fontSize: { xs: '2.5rem', md: '3.5rem' },
              fontFamily: '"Manrope", "Helvetica", "Arial", sans-serif',
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
            }}
          >
            COMPLETED <Box component="span" sx={{ color: 'secondary.main' }}>PROJECTS</Box>
          </Typography>
          <Typography
            ref={subtitleRef}
            variant="h5"
            sx={{
              color: 'text.secondary',
              maxWidth: '600px',
              mx: 'auto',
              fontSize: { xs: '1rem', md: '1.2rem' },
              lineHeight: 1.6,
              fontFamily: '"Manrope", "Helvetica", "Arial", sans-serif',
              fontWeight: 500,
            }}
          >
            Exploring our portfolio of innovative steel construction projects across various sectors
          </Typography>
        </Box>
      </Container>

      {/* TRUE EDGE-TO-EDGE Horizontal Scrolling Section */}
      <Box 
        sx={{ 
          width: '100%',
          height: '70vh',
          position: 'relative',
          overflow: 'hidden',
          userSelect: 'none',
          mt: 2,
        }}
      >
        {/* Left Scroll Button */}
        <IconButton
          onClick={() => scrollHorizontal('left')}
          disabled={!canScrollLeft}
          sx={{
            position: 'absolute',
            left: 10,
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 20,
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)',
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            border: '1px solid rgba(0, 0, 0, 0.1)',
            color: 'black',
            opacity: canScrollLeft ? 0.9 : 0.3,
            transition: 'all 0.3s ease',
            '&:hover': {
              background: 'rgba(255, 255, 255, 1)',
              opacity: 1,
              transform: 'translateY(-50%) scale(1.1)',
            },
            '&.Mui-disabled': {
              opacity: 0.3,
            }
          }}
        >
          <ArrowBackIcon />
        </IconButton>

        {/* Right Scroll Button */}
        <IconButton
          onClick={() => scrollHorizontal('right')}
          disabled={!canScrollRight}
          sx={{
            position: 'absolute',
            right: 10,
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 20,
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)',
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            border: '1px solid rgba(0, 0, 0, 0.1)',
            color: 'black',
            opacity: canScrollRight ? 0.9 : 0.3,
            transition: 'all 0.3s ease',
            '&:hover': {
              background: 'rgba(255, 255, 255, 1)',
              opacity: 1,
              transform: 'translateY(-50%) scale(1.1)',
            },
            '&.Mui-disabled': {
              opacity: 0.3,
            }
          }}
        >
          <ArrowForwardIcon />
        </IconButton>

        {/* TRUE EDGE-TO-EDGE Scroll Container */}
        <Box 
          ref={horizontalContainerRef}
          sx={{
            display: 'flex',
            height: '100%',
            alignItems: 'center',
            overflowX: 'auto',
            overflowY: 'hidden',
            gap: '20px',
            padding: '0 0px', // NO PADDING - true edge-to-edge
            width: '100%',
            // Hide scrollbar for cleaner look
            '&::-webkit-scrollbar': {
              display: 'none',
            },
            scrollbarWidth: 'none', // Firefox
            msOverflowStyle: 'none', // IE and Edge
          }}
        >
          {/* Add extra space at the start for true edge alignment */}
          <Box sx={{ flex: '0 0 auto', width: '20px', height: '100%' }} />
          
          {projects.map((project, index) => (
            <Box
              key={project.id}
              sx={{
                flex: '0 0 auto',
                width: '280px',
                height: '450px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'scale(1.05)',
                }
              }}
              onClick={() => handleProjectClick(index)}
            >
              <Card
                sx={{
                  width: '100%',
                  height: '100%',
                  background: project.image ? 'linear-gradient(135deg, #000000 0%, #333333 100%)' : 'linear-gradient(135deg, #666666 0%, #888888 100%)',
                  borderRadius: '15px',
                  overflow: 'hidden',
                  boxShadow: activeProject === index 
                    ? '0 25px 50px rgba(255,215,0,0.3)'
                    : '0 15px 35px rgba(0,0,0,0.2)',
                  border: activeProject === index 
                    ? '3px solid' 
                    : '1px solid rgba(255,255,255,0.1)',
                  borderColor: activeProject === index ? 'secondary.main' : 'transparent',
                  transform: activeProject === index ? 'scale(1.05)' : 'scale(1)',
                  transition: 'all 0.4s ease',
                  position: 'relative',
                }}
              >
                {/* Project Image */}
                <Box
                  sx={{
                    width: '100%',
                    height: '70%',
                    backgroundImage: project.image ? `url(${project.image})` : 'none',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                    position: 'relative',
                    backgroundColor: project.image ? 'transparent' : '#f5f5f5',
                    '&::after': {
                      content: '""',
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      height: '50%',
                      background: 'linear-gradient(transparent 0%, #000000 100%)',
                    }
                  }}
                />

                {/* Project Info Overlay */}
                <CardContent
                  sx={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    background: 'rgba(0,0,0,0.8)',
                    color: 'white',
                    p: 2,
                    backdropFilter: 'blur(10px)',
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      fontSize: '1rem',
                      mb: 1,
                      color: '#FFFFFF',
                      lineHeight: 1.2,
                    }}
                  >
                    {project.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: 'rgba(255,255,255,0.8)',
                      fontSize: '0.75rem',
                      mb: 2,
                    }}
                  >
                    {project.category} • {project.status}
                  </Typography>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <Typography
                      variant="caption"
                      sx={{
                        color: 'secondary.main',
                        fontWeight: 600,
                        fontSize: '0.65rem',
                      }}
                    >
                      Click to view details
                    </Typography>
                    <Box
                      sx={{
                        width: '22px',
                        height: '22px',
                        borderRadius: '50%',
                        background: activeProject === index ? 'secondary.main' : 'rgba(255,255,255,0.2)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: activeProject === index ? 'black' : 'white',
                        fontSize: '0.65rem',
                        fontWeight: 'bold',
                      }}
                    >
                      {index + 1}
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Box>
          ))}
          
          {/* Add extra space at the end for true edge alignment */}
          <Box sx={{ flex: '0 0 auto', width: '20px', height: '100%' }} />
        </Box>

        {/* Scroll Indicator */}
        <Box
          sx={{
            position: 'absolute',
            bottom: '30px',
            left: '50%',
            transform: 'translateX(-50%)',
            textAlign: 'center',
            color: 'text.secondary',
            zIndex: 10,
            background: 'rgba(255, 255, 255, 0.9)',
            backdropFilter: 'blur(10px)',
            padding: '8px 16px',
            borderRadius: '20px',
            border: '1px solid rgba(0,0,0,0.1)',
          }}
        >
          <Typography variant="body2" sx={{ mb: 1, fontSize: '0.8rem', fontWeight: 600 }}>
            {activeProject === null 
              ? 'Click on any project to view details' 
              : `Project ${activeProject + 1} of ${projects.length} selected`
            }
          </Typography>
        </Box>
      </Box>

      {/* Project Details Section - Only shows when a project is selected */}
      {activeProject !== null && (
        <Container maxWidth="xl">
          <Box 
            ref={detailsSectionRef}
            className="project-details-section" 
            sx={{ py: 6, minHeight: '60vh' }}
          >
            <Grid container spacing={6} alignItems="flex-start">
              {/* Left Column - Project Description */}
              <Grid item xs={12} md={6}>
                <Box sx={{ pr: { md: 4 } }}>
                  {/* Project Number and Category */}
                  <Box sx={{ mb: 3 }}>
                    <Typography
                      variant="h6"
                      sx={{
                        color: 'secondary.main',
                        fontWeight: 700,
                        fontSize: '0.9rem',
                        letterSpacing: '0.1em',
                        mb: 1,
                      }}
                    >
                      PROJECT {String(activeProject + 1).padStart(2, '0')}
                    </Typography>
                    <Typography
                      variant="h3"
                      sx={{
                        fontWeight: 800,
                        color: 'black',
                        fontSize: { xs: '1.8rem', md: '2.5rem' },
                        fontFamily: '"Manrope", "Helvetica", "Arial", sans-serif',
                        lineHeight: 1.1,
                        mb: 2,
                      }}
                    >
                      {projects[activeProject]?.title}
                    </Typography>
                    <Box
                      sx={{
                        display: 'inline-block',
                        background: 'rgba(255,215,0,0.1)',
                        color: 'secondary.main',
                        px: 2,
                        py: 1,
                        borderRadius: '20px',
                        fontSize: '0.8rem',
                        fontWeight: 600,
                      }}
                    >
                      {projects[activeProject]?.category}
                    </Box>
                  </Box>

                  {/* Project Description */}
                  <Typography
                    variant="body1"
                    sx={{
                      color: 'black',
                      lineHeight: 1.8,
                      fontSize: '1rem',
                      mb: 3,
                      fontFamily: '"Manrope", "Helvetica", "Arial", sans-serif',
                      fontWeight: 500,
                    }}
                  >
                    {projects[activeProject]?.description}
                  </Typography>

                  {/* Project Specifications */}
                  <Grid container spacing={2} sx={{ mb: 4 }}>
                    <Grid item xs={6}>
                      <Typography variant="h6" sx={{ color: 'secondary.main', fontWeight: 700, mb: 1, fontSize: '0.9rem' }}>
                        TONNAGE
                      </Typography>
                      <Typography variant="body1" sx={{ color: 'black', fontWeight: 500, fontSize: '0.9rem' }}>
                        {projects[activeProject]?.tonnage}
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="h6" sx={{ color: 'secondary.main', fontWeight: 700, mb: 1, fontSize: '0.9rem' }}>
                        Location
                      </Typography>
                      <Typography variant="body1" sx={{ color: 'black', fontWeight: 500, fontSize: '0.9rem' }}>
                        {projects[activeProject]?.location}
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="h6" sx={{ color: 'secondary.main', fontWeight: 700, mb: 1, fontSize: '0.9rem' }}>
                        Status
                      </Typography>
                      <Typography variant="body1" sx={{ color: 'black', fontWeight: 500, fontSize: '0.9rem' }}>
                        {projects[activeProject]?.status}
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="h6" sx={{ color: 'secondary.main', fontWeight: 700, mb: 1, fontSize: '0.9rem' }}>
                        Category
                      </Typography>
                      <Typography variant="body1" sx={{ color: 'black', fontWeight: 500, fontSize: '0.9rem' }}>
                        {projects[activeProject]?.category}
                      </Typography>
                    </Grid>
                  </Grid>

                  {/* Navigation Buttons */}
                  <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', mb: 4 }}>
                    <IconButton
                      onClick={() => navigateProjects('prev')}
                      disabled={activeProject === 0}
                      sx={{
                        border: '2px solid',
                        borderColor: activeProject === 0 ? 'grey.400' : 'secondary.main',
                        color: activeProject === 0 ? 'grey.400' : 'secondary.main',
                        '&:hover': activeProject !== 0 ? {
                          background: 'secondary.main',
                          color: 'black',
                        } : {},
                      }}
                    >
                      <ArrowBackIcon />
                    </IconButton>
                    <Typography variant="body2" sx={{ color: 'text.secondary', mx: 1, fontSize: '0.8rem' }}>
                      {activeProject + 1} / {projects.length}
                    </Typography>
                    <IconButton
                      onClick={() => navigateProjects('next')}
                      disabled={activeProject === projects.length - 1}
                      sx={{
                        border: '2px solid',
                        borderColor: activeProject === projects.length - 1 ? 'grey.400' : 'secondary.main',
                        color: activeProject === projects.length - 1 ? 'grey.400' : 'secondary.main',
                        '&:hover': activeProject !== projects.length - 1 ? {
                          background: 'secondary.main',
                          color: 'black',
                        } : {},
                      }}
                    >
                      <ArrowForwardIcon />
                    </IconButton>
                  </Box>
                </Box>
              </Grid>

              {/* Right Column - Project Image */}
              <Grid item xs={12} md={6}>
                <Box sx={{ mt: 4 }}>
                  <Box
                    onClick={handleImageClick}
                    sx={{
                      height: '500px',
                      borderRadius: '20px',
                      overflow: 'hidden',
                      boxShadow: '0 25px 50px rgba(0,0,0,0.2)',
                      position: 'relative',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        transform: 'scale(1.02)',
                        boxShadow: '0 30px 60px rgba(0,0,0,0.3)',
                      },
                      '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: 'linear-gradient(45deg, rgba(255,215,0,0.1) 0%, transparent 50%)',
                        zIndex: 1,
                      }
                    }}
                  >
                    <Box
                      sx={{
                        width: '100%',
                        height: '100%',
                        backgroundImage: projects[activeProject]?.image ? `url(${projects[activeProject]?.image})` : 'none',
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        backgroundRepeat: 'no-repeat',
                        backgroundColor: projects[activeProject]?.image ? 'transparent' : '#f5f5f5',
                        transition: 'all 0.5s ease',
                      }}
                    />
                    {/* Hover Overlay */}
                    <Box
                      sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: 'rgba(0,0,0,0.3)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        opacity: 0,
                        transition: 'opacity 0.3s ease',
                        '&:hover': {
                          opacity: 1,
                        }
                      }}
                    >
                      <Typography
                        variant="h6"
                        sx={{
                          color: 'white',
                          fontWeight: 700,
                          background: 'rgba(255,215,0,0.9)',
                          color: 'black',
                          px: 3,
                          py: 1,
                          borderRadius: '25px',
                          fontSize: '0.9rem',
                        }}
                      >
                        Click to View Gallery
                      </Typography>
                    </Box>
                  </Box>

                  {/* View Gallery Button */}
                  <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
                    <Button
                      variant="contained"
                      onClick={handleOpenGallery}
                      sx={{
                        background: 'secondary.main',
                        color: 'black',
                        fontWeight: 700,
                        px: 4,
                        py: 1.5,
                        fontSize: '1rem',
                        width: '30%',
                        minWidth: '150px',
                        borderRadius: '8px',
                        '&:hover': {
                          background: 'secondary.dark',
                          transform: 'translateY(-2px)',
                          boxShadow: '0 8px 20px rgba(255,215,0,0.3)',
                        },
                        transition: 'all 0.3s ease',
                      }}
                    >
                      View Gallery
                    </Button>
                  </Box>
                </Box>
              </Grid>
            </Grid>
          </Box>
        </Container>
      )}

      {/* Gallery Dialog */}
      <Dialog
        open={galleryOpen}
        onClose={handleCloseGallery}
        maxWidth="xl"
        fullWidth
        sx={{
          '& .MuiDialog-paper': {
            background: '#000000',
            color: 'white',
            overflow: 'hidden',
          }
        }}
      >
        <Box sx={{ position: 'relative', height: '80vh' }}>
          {/* Close Button */}
          <IconButton
            onClick={handleCloseGallery}
            sx={{
              position: 'absolute',
              top: 16,
              right: 16,
              color: 'white',
              background: 'rgba(0,0,0,0.5)',
              zIndex: 10,
              '&:hover': {
                background: 'rgba(255,215,0,0.8)',
                color: 'black',
              }
            }}
          >
            <CloseIcon />
          </IconButton>

          {/* Gallery Title */}
          <Box sx={{ position: 'absolute', top: 20, left: 20, zIndex: 10 }}>
            <Typography variant="h5" sx={{ color: 'white', fontWeight: 700 }}>
              {projects[activeProject]?.title} - Gallery
            </Typography>
            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
              {galleryImages.length} images
            </Typography>
          </Box>

          {/* Horizontal Gallery Scroll */}
          <Box
            ref={galleryContainerRef}
            sx={{
              display: 'flex',
              height: '100%',
              alignItems: 'center',
              overflowX: 'auto',
              overflowY: 'hidden',
              gap: '20px',
              padding: '0 20px',
              '&::-webkit-scrollbar': {
                height: '8px',
              },
              '&::-webkit-scrollbar-track': {
                background: 'rgba(255,255,255,0.1)',
                borderRadius: '4px',
              },
              '&::-webkit-scrollbar-thumb': {
                background: 'rgba(255,215,0,0.6)',
                borderRadius: '4px',
                '&:hover': {
                  background: 'rgba(255,215,0,0.8)',
                }
              }
            }}
          >
            {galleryImages.map((image, index) => (
              <Box
                key={index}
                sx={{
                  flex: '0 0 auto',
                  width: '400px',
                  height: '500px',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'scale(1.05)',
                    boxShadow: '0 15px 40px rgba(255,215,0,0.3)',
                  }
                }}
              >
                <Box
                  sx={{
                    width: '100%',
                    height: '100%',
                    backgroundImage: image ? `url(${image})` : 'none',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                    backgroundColor: image ? 'transparent' : '#f5f5f5',
                  }}
                />
              </Box>
            ))}
          </Box>
        </Box>
      </Dialog>
    </Box>
  );
};

export default ProjectsScreen;