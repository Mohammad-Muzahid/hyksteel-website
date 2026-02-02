import React, { useRef, useEffect, useState } from 'react';
import { Box } from '@mui/material';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Clients from './Clients';
import Consultants from './Consultants';
// Remove Partners import

gsap.registerPlugin(ScrollTrigger);

const LayeredSections = () => {
  const containerRef = useRef(null);
  const clientsRef = useRef(null);
  const consultantsRef = useRef(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;

    const ctx = gsap.context(() => {
      // Clients section - stays at bottom
      gsap.fromTo(clientsRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: clientsRef.current,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          }
        }
      );

      // Consultants section - slides up over clients
      gsap.fromTo(consultantsRef.current,
        { 
          opacity: 0, 
          y: 100,
          position: 'relative',
          zIndex: 2
        },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: consultantsRef.current,
            start: 'top 90%',
            end: 'bottom 10%',
            toggleActions: 'play none none reverse',
            markers: false,
          }
        }
      );

      // Removed Partners animation

    }, containerRef);

    return () => ctx.revert();
  }, [isMounted]);

  return (
    <Box ref={containerRef}>
      {/* Clients - Base layer */}
      <Box ref={clientsRef}>
        <Clients />
      </Box>
      
      {/* Consultants - Slides over clients */}
      <Box ref={consultantsRef} sx={{ mt: -8 }}>
        <Consultants />
      </Box>
      
      {/* Removed Partners section */}
    </Box>
  );
};

export default LayeredSections;