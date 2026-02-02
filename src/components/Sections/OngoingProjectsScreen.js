import React, { useEffect, useRef, useState } from 'react';
import { Box, Container, Typography, Grid, Card, CardContent, Button, useTheme, IconButton, Dialog } from '@mui/material';
import { gsap } from 'gsap';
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
    return null;
  }
};

const OngoingProjectsScreen = () => {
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

  // Get placeholder background style
  const getPlaceholderStyle = () => {
    return {
      background: 'linear-gradient(135deg, #666666 0%, #888888 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      fontSize: '0.8rem',
      fontWeight: 'bold'
    };
  };

  // Ongoing projects data with safe image imports
  const projects = [
    {
      id: 1,
      title: "Creek Waters",
      description: "Large-scale commercial tower project featuring advanced steel structures for modern office spaces and retail areas. Incorporating seismic-resistant design and sustainable materials.",
      image: safeRequire('creek-waters1.png'),
      category: "Residential",
      tonnage: "490 TONNES",
      location: "Dubai Creek Harbour, Dubai",
      status: "In Progress",
      gallery: [
        safeRequire('creek-waters1.png'),
        safeRequire('creek-waters2.png'),
        safeRequire('creek-waters3.png'),
        safeRequire('creek-waters4.png'),
        safeRequire('creek-waters5.png'),
        safeRequire('creek-waters6.png'),
        safeRequire('creek-waters7.png'),
        safeRequire('creek-waters8.png'),
        safeRequire('creek-waters9.png')
      ].filter(img => img !== null)
    },
    {
      id: 2,
      title: "Altai Tower",
      description: "Modern residential tower with premium steel frameworks and smart building technologies. Designed for luxury living with panoramic city views.",
      image: safeRequire('altai-tower1.png'),
      category: "Residential",
      tonnage: "216 TONNES",
      location: "Jumeirah Village Triangle, Dubai",
      status: "In Progress",
      gallery: [
        safeRequire('altai-tower1.png'),
        safeRequire('altai-tower2.png')
      ].filter(img => img !== null)
    },
    {
      id: 3,
      title: "DMC New Office Complex",
      description: "Major office complex expansion with specialized steel structures for corporate facilities and collaborative workspaces. Focus on modular construction and energy efficiency.",
      image: safeRequire('dmc-new-office1.png'),
      category: "Commercial",
      tonnage: "105 TONNES",
      location: "Dubai Maritime City, Dubai",
      status: "Planning Phase",
      gallery: [
        safeRequire('dmc-new-office1.png'),
        safeRequire('dmc-new-office2.png'),
        safeRequire('dmc-new-office3.png'),
        safeRequire('dmc-new-office4.png'),
        safeRequire('dmc-new-office5.png')
      ].filter(img => img !== null)
    },
    {
      id: 4,
      title: "Elbrus Tower",
      description: "High-end residential tower with premium steel structures, featuring sustainable design elements and luxury amenities. Smart home integration throughout.",
      image: safeRequire('elbrus-tower1.png'),
      category: "Residential",
      tonnage: "100 TONNES",
      location: "Jumeirah Village Triangle, Dubai",
      status: "In Progress",
      gallery: [
        safeRequire('elbrus-tower1.png')
      ].filter(img => img !== null)
    },
    {
      id: 5,
      title: "Greenside Residence",
      description: "Luxury residential complex renovation and expansion with new steel structures, modern facades, and enhanced living experience areas.",
      image: safeRequire('greenside-residence1.png'),
      category: "Residential",
      tonnage: "100 TONNES",
      location: "Dubai Hills Estate, Dubai",
      status: "In Progress",
      gallery: [
        safeRequire('greenside-residence1.png'),
        safeRequire('greenside-residence2.png')
      ].filter(img => img !== null)
    },
    {
      id: 6,
      title: "Nashama Town Square",
      description: "Second phase development of business hub with advanced office facilities, conference centers, and administrative blocks using sustainable steel construction.",
      image: safeRequire('nashama-town1.png'),
      category: "Commercial",
      tonnage: "130 TONNES",
      location: "Town Square, Nashama, Dubai",
      status: "Early Stage",
      gallery: [
        safeRequire('nashama-town1.png'),
        safeRequire('nashama-town2.png')
      ].filter(img => img !== null)
    },
    {
      id: 7,
      title: "Mai Dubai Tower",
      description: "New commercial tower featuring innovative steel design for large office spaces, retail areas, and collaborative working environments.",
      image: safeRequire('mai-dubai1.png'),
      category: "Industrial",
      tonnage: "90 TONNES",
      location: "Al Yalayis 2, Dubai",
      status: "In Progress",
      gallery: [
        safeRequire('mai-dubai1.png')
      ].filter(img => img !== null)
    },
    {
      id: 8,
      title: "Sky Living Residence",
      description: "Major residential project utilizing advanced steel construction techniques for high-rise structural integrity and luxury amenities.",
      image: safeRequire('sky-living1.png'),
      category: "Residential",
      tonnage: "110 TONNES",
      location: "Jumeirah Village Circle, Dubai",
      status: "In Progress",
      gallery: [
        safeRequire('sky-living1.png'),
        safeRequire('sky-living2.png')
      ].filter(img => img !== null)
    },
    {
      id: 9,
      title: "Sky Vista Residence",
      description: "Major residential project utilizing advanced steel construction techniques for high-rise structural integrity and luxury amenities.",
      image: safeRequire('sky-vista1.png'),
      category: "Residential",
      tonnage: "110 TONNES",
      location: "Jumeirah Village Circle, Dubai",
      status: "In Progress",
      gallery: [
        safeRequire('sky-vista1.png')
      ].filter(img => img !== null)
    },
    {
      id: 10,
      title: "Palm Jumeirah Villa Complex",
      description: "Luxury villa complex with integrated community center, featuring complex steel structures for unique architectural elements and coastal design.",
      image: safeRequire('palm-jumeirah1.png'),
      category: "Residential",
      tonnage: "50 TONNES",
      location: "Palm Jumeirah, Dubai",
      status: "In Progress",
      gallery: [
        safeRequire('palm-jumeirah1.png'),
        safeRequire('palm-jumeirah2.png')
      ].filter(img => img !== null)
    },
    {
      id: 11,
      title: "Peace Suits Hotel",
      description: "Boutique hotel project with specialized steel structures for luxury suites and hospitality facilities. Focus on elegant design and guest comfort.",
      image: safeRequire('peace-suits-hotel1.png'),
      category: "Hotel",
      tonnage: "220 TONNES",
      location: "Jumeirah Village Circle, Dubai",
      status: "In Progress",
      gallery: [
        safeRequire('peace-suits-hotel1.png'),
        safeRequire('peace-suits-hotel2.png')
      ].filter(img => img !== null)
    },
    {
      id: 12,
      title: "Address Hotel Tower",
      description: "Premium hotel tower expansion featuring advanced steel frameworks for luxury accommodations and world-class amenities with stunning city views.",
      image: safeRequire('address-hotel1.png'),
      category: "Hotel",
      tonnage: "120 TONNES",
      location: "Ras-Al-Khaimah",
      status: "In Progress",
      gallery: [
        safeRequire('address-hotel1.png'),
        safeRequire('address-hotel2.png'),
        safeRequire('address-hotel3.png'),
        safeRequire('address-hotel4.png')
      ].filter(img => img !== null)
    },
    {
      id: 13,
      title: "Sales Centre Tiger",
      description: "Modern sales center with innovative steel structures for premium customer experience areas and exhibition spaces with dynamic architectural elements.",
      image: safeRequire('sales-centre-tiger1.png'),
      category: "Commercial",
      tonnage: "400 TONNES",
      location: "Ajman",
      status: "In Progress",
      gallery: [
        safeRequire('sales-centre-tiger1.png'),
        safeRequire('sales-centre-tiger2.png'),
        safeRequire('sales-centre-tiger3.png')
      ].filter(img => img !== null)
    },
    {
      id: 14,
      title: "Innovo Warehouse",
      description: "Innovative mixed-use tower featuring cutting-edge steel construction techniques for residential, commercial, and recreational spaces in one complex.",
      image: safeRequire('innovo1.png'),
      category: "Warehouse",
      tonnage: "90 TONNES",
      location: "Al Layan, Dubai",
      status: "In Progress",
      gallery: [
        safeRequire('innovo1.png')
      ].filter(img => img !== null)
    },
    {
      id: 15,
      title: "Parkside Residence",
      description: "Luxury residential project adjacent to park areas, featuring sustainable steel structures and green building technologies for eco-friendly living.",
      image: safeRequire('parkside-residence1.png'),
      category: "Residential",
      tonnage: "68 TONNES",
      location: "Dubai Hills Estate, Dubai",
      status: "In Progress",
      gallery: [
        safeRequire('parkside-residence1.png'),
        safeRequire('parkside-residence2.png')
      ].filter(img => img !== null)
    }
  ].filter(project => project.image !== null); // Remove projects with no main image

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
    if (activeProject !== null && projects[activeProject]?.gallery?.length > 0) {
      setGalleryImages(projects[activeProject].gallery);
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
        <Typography color="text.primary">Loading Ongoing Projects...</Typography>
      </Box>
    );
  }

  return (
    <Box 
      ref={sectionRef}
      id="ongoing-projects-screen"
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
            mb: 2,
            mt: 2,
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
            ONGOING <Box component="span" sx={{ color: 'secondary.main' }}>PROJECTS</Box>
          </Typography>
          <Typography
            ref={subtitleRef}
            variant="h5"
            sx={{
              color: 'text.secondary',
              maxWidth: '500px',
              mx: 'auto',
              fontSize: { xs: '1rem', md: '1.2rem' },
              lineHeight: 1.5,
              fontFamily: '"Manrope", "Helvetica", "Arial", sans-serif',
              fontWeight: 500,
            }}
          >
            Currently active projects showcasing our ongoing commitment to excellence in steel construction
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
                width: '260px',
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
                  background: 'linear-gradient(135deg, #000000 0%, #333333 100%)',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  boxShadow: activeProject === index 
                    ? '0 20px 40px rgba(255,215,0,0.3)'
                    : '0 10px 25px rgba(0,0,0,0.2)',
                  border: activeProject === index 
                    ? '3px solid' 
                    : '1px solid rgba(255,255,255,0.1)',
                  borderColor: activeProject === index ? 'secondary.main' : 'transparent',
                  transform: activeProject === index ? 'scale(1.05)' : 'scale(1)',
                  transition: 'all 0.4s ease',
                  position: 'relative',
                }}
              >
                {/* Status Badge */}
                <Box
                  sx={{
                    position: 'absolute',
                    top: 12,
                    right: 12,
                    background: 'rgba(255,215,0,0.9)',
                    color: 'black',
                    padding: '4px 8px',
                    borderRadius: '12px',
                    fontSize: '0.7rem',
                    fontWeight: 'bold',
                    zIndex: 2,
                  }}
                >
                  {project.status}
                </Box>

                {/* Project Image */}
                <Box
                  sx={{
                    width: '100%',
                    height: '75%',
                    backgroundImage: project.image ? `url(${project.image})` : 'none',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                    position: 'relative',
                    ...(project.image ? {} : getPlaceholderStyle()),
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
                >
                  {!project.image && 'Image Coming Soon'}
                </Box>

                {/* Project Info Overlay */}
                <CardContent
                  sx={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    background: 'rgba(0,0,0,0.8)',
                    color: 'white',
                    p: 1.5,
                    backdropFilter: 'blur(10px)',
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      fontSize: '1rem',
                      mb: 0.5,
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
                      mb: 1,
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
            sx={{ py: 6, minHeight: '70vh' }}
          >
            <Grid container spacing={5} alignItems="flex-start">
              {/* Left Column - Project Description */}
              <Grid item xs={12} md={6}>
                <Box sx={{ pr: { md: 3 } }}>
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
                        py: 0.5,
                        borderRadius: '15px',
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        mr: 2,
                      }}
                    >
                      {projects[activeProject]?.category}
                    </Box>
                    <Box
                      sx={{
                        display: 'inline-block',
                        background: 'rgba(76,175,80,0.1)',
                        color: 'success.main',
                        px: 2,
                        py: 0.5,
                        borderRadius: '15px',
                        fontSize: '0.8rem',
                        fontWeight: 600,
                      }}
                    >
                      {projects[activeProject]?.status}
                    </Box>
                  </Box>

                  {/* Project Description */}
                  <Typography
                    variant="body1"
                    sx={{
                      color: 'black',
                      lineHeight: 1.7,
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
                      borderRadius: '15px',
                      overflow: 'hidden',
                      boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
                      position: 'relative',
                      cursor: projects[activeProject]?.image ? 'pointer' : 'default',
                      transition: 'all 0.3s ease',
                      '&:hover': projects[activeProject]?.image ? {
                        transform: 'scale(1.02)',
                        boxShadow: '0 25px 50px rgba(0,0,0,0.3)',
                      } : {},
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
                        transition: 'all 0.5s ease',
                        ...(projects[activeProject]?.image ? {} : getPlaceholderStyle()),
                      }}
                    >
                      {!projects[activeProject]?.image && 'Image Coming Soon'}
                    </Box>
                    {/* Hover Overlay - Only show if image exists */}
                    {projects[activeProject]?.image && (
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
                    )}
                  </Box>

                  {/* View Gallery Button - Only show if gallery has images */}
                  {projects[activeProject]?.gallery?.length > 0 && (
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
                        View Gallery ({projects[activeProject]?.gallery?.length})
                      </Button>
                    </Box>
                  )}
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
                    ...(image ? {} : getPlaceholderStyle()),
                  }}
                >
                  {!image && 'Image Coming Soon'}
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Dialog>
    </Box>
  );
};

export default OngoingProjectsScreen;