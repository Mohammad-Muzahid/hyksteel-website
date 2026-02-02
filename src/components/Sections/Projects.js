import React, { useEffect, useRef, useState } from 'react';
import { Box, Container, Typography, Grid, Card, CardMedia, CardContent, useTheme, Button } from '@mui/material';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useNavigate } from 'react-router-dom';
import { homeContent } from '../../content/homeContent';

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const projectsRef = useRef([]);
  const [isMounted, setIsMounted] = useState(false);

  // Initialize component
  useEffect(() => {
    setIsMounted(true);
    console.log('🎬 Projects component mounted');
  }, []);

  // Handle navigation to projects screen
  const handleViewAllProjects = () => {
    navigate('/projects');
  };

  // Handle individual project click
  const handleProjectClick = (type) => {
    if (type === 'completed') {
      navigate('/projects');
    } else if (type === 'ongoing') {
      navigate('/ongoing-projects');
    }
  };

  // GSAP animations
  useEffect(() => {
    if (!isMounted) return;

    const ctx = gsap.context(() => {
      // Main section animation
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
      .fromTo(projectsRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "power3.out" },
        "-=0.3"
      );

      // Individual project card animations
      projectsRef.current.forEach((project, index) => {
        if (project) {
          gsap.fromTo(project,
            {
              opacity: 0,
              scale: 0.9,
              rotationY: -10
            },
            {
              opacity: 1,
              scale: 1,
              rotationY: 0,
              duration: 0.8,
              delay: index * 0.1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: project,
                start: 'top 85%',
                end: 'bottom 20%',
                toggleActions: 'play none none reverse',
              }
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [isMounted]);

  const addToRefs = (el) => {
    if (el && !projectsRef.current.includes(el)) {
      projectsRef.current.push(el);
    }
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
      id="projects"
      sx={{ 
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        background: '#FFFFFF',
        py: { xs: 8, md: 12 },
      }}
    >
      
      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
        {/* Section Header - Centered at Top */}
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Typography
            ref={titleRef}
            variant="h2"
            sx={{
              fontWeight: 800,
              color: 'black',
              mb: 2,
              fontSize: { xs: '2.5rem', md: '3.5rem' },
              fontFamily: '"Manrope", "Helvetica", "Arial", sans-serif',
              letterSpacing: '-0.02em',
            }}
          >
            {homeContent.projects.title}
          </Typography>
          <Typography
            ref={subtitleRef}
            variant="h6"
            sx={{
              color: 'black',
              maxWidth: '800px',
              mx: 'auto',
              fontSize: { xs: '1.1rem', md: '1.3rem' },
              lineHeight: 1.6,
              opacity: 0.9,
              fontFamily: '"Manrope", "Helvetica", "Arial", sans-serif',
              fontWeight: 500,
            }}
          >
            Showcasing our excellence in steel construction and innovative engineering solutions
          </Typography>
        </Box>

        {/* Projects Grid - Only 2 Projects */}
        <Grid container spacing={4} justifyContent="center">
          {/* Completed Projects Card */}
          <Grid item xs={12} md={6} lg={5}>
            <Card
              ref={addToRefs}
              onClick={() => handleProjectClick('completed')}
              sx={{
                height: '100%',
                background: '#FFFFFF',
                borderRadius: 3,
                overflow: 'hidden',
                border: '1px solid rgba(0, 0, 0, 0.1)',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                transition: 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                cursor: 'pointer',
                '&:hover': {
                  transform: 'translateY(-12px) scale(1.02)',
                  boxShadow: `
                    0 25px 50px rgba(0, 0, 0, 0.15),
                    0 0 0 1px rgba(255, 215, 0, 0.3),
                    0 0 30px rgba(255, 215, 0, 0.1)
                  `,
                  border: '1px solid rgba(255, 215, 0, 0.3)',
                  '& .project-image': {
                    transform: 'scale(1.1)',
                  },
                },
              }}
            >
              {/* Project Image */}
              <CardMedia
                className="project-image"
                sx={{
                  height: 280,
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'transform 0.4s ease',
                  backgroundImage: 'url(/images/completed-projects.png)',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.3) 100%)',
                    zIndex: 1,
                  }
                }}
              />

              <CardContent sx={{ p: 4, position: 'relative', zIndex: 2 }}>
                {/* Project Title */}
                <Typography
                  variant="h5"
                  sx={{
                    color: 'black',
                    fontWeight: 700,
                    fontSize: '1.5rem',
                    fontFamily: '"Manrope", "Helvetica", "Arial", sans-serif',
                    mb: 3,
                    textAlign: 'center',
                  }}
                >
                  Completed Projects
                </Typography>

                {/* View Project Button - Simple Yellow Text */}
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'center',
                  }}
                >
                  <Button
                    onClick={() => handleProjectClick('completed')}
                    sx={{
                      color: 'secondary.main',
                      fontWeight: 700,
                      fontSize: '0.9rem',
                      fontFamily: '"Manrope", "Helvetica", "Arial", sans-serif',
                      textTransform: 'none',
                      padding: '8px 16px',
                      '&:hover': {
                        backgroundColor: 'transparent',
                        color: 'secondary.dark',
                        transform: 'translateX(5px)',
                      },
                      transition: 'all 0.3s ease',
                    }}
                    endIcon={<Box sx={{ fontSize: '1.1rem' }}>→</Box>}
                  >
                    View Completed Projects
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Ongoing Projects Card */}
          <Grid item xs={12} md={6} lg={5}>
            <Card
              ref={addToRefs}
              onClick={() => handleProjectClick('ongoing')}
              sx={{
                height: '100%',
                background: '#FFFFFF',
                borderRadius: 3,
                overflow: 'hidden',
                border: '1px solid rgba(0, 0, 0, 0.1)',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                transition: 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                cursor: 'pointer',
                '&:hover': {
                  transform: 'translateY(-12px) scale(1.02)',
                  boxShadow: `
                    0 25px 50px rgba(0, 0, 0, 0.15),
                    0 0 0 1px rgba(255, 215, 0, 0.3),
                    0 0 30px rgba(255, 215, 0, 0.1)
                  `,
                  border: '1px solid rgba(255, 215, 0, 0.3)',
                  '& .project-image': {
                    transform: 'scale(1.1)',
                  },
                },
              }}
            >
              {/* Project Image */}
              <CardMedia
                className="project-image"
                sx={{
                  height: 280,
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'transform 0.4s ease',
                  backgroundImage: 'url(/images/ongoing-projects.png)',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.3) 100%)',
                    zIndex: 1,
                  }
                }}
              />

              <CardContent sx={{ p: 4, position: 'relative', zIndex: 2 }}>
                {/* Project Title */}
                <Typography
                  variant="h5"
                  sx={{
                    color: 'black',
                    fontWeight: 700,
                    fontSize: '1.5rem',
                    fontFamily: '"Manrope", "Helvetica", "Arial", sans-serif',
                    mb: 3,
                    textAlign: 'center',
                  }}
                >
                  Ongoing Projects
                </Typography>

                {/* View Project Button - Simple Yellow Text */}
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'center',
                  }}
                >
                  <Button
                    onClick={() => handleProjectClick('ongoing')}
                    sx={{
                      color: 'secondary.main',
                      fontWeight: 700,
                      fontSize: '0.9rem',
                      fontFamily: '"Manrope", "Helvetica", "Arial", sans-serif',
                      textTransform: 'none',
                      padding: '8px 16px',
                      '&:hover': {
                        backgroundColor: 'transparent',
                        color: 'secondary.dark',
                        transform: 'translateX(5px)',
                      },
                      transition: 'all 0.3s ease',
                    }}
                    endIcon={<Box sx={{ fontSize: '1.1rem' }}>→</Box>}
                  >
                    View Ongoing Projects
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Call to Action */}
        <Box sx={{ textAlign: 'center', mt: 8 }}>
          <Button
            onClick={handleViewAllProjects}
            sx={{
              backgroundColor: 'secondary.main',
              color: 'black',
              borderRadius: '30px',
              fontWeight: 800,
              fontSize: '1.1rem',
              fontFamily: '"Manrope", "Helvetica", "Arial", sans-serif',
              textTransform: 'none',
              padding: '14px 36px',
              boxShadow: '0 8px 25px rgba(255, 215, 0, 0.3)',
              '&:hover': {
                backgroundColor: 'secondary.dark',
                transform: 'translateY(-3px)',
                boxShadow: '0 12px 35px rgba(255, 215, 0, 0.4)',
              },
              transition: 'all 0.3s ease',
            }}
          >
            View All Projects
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default Projects;