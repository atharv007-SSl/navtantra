import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import ProjectsSection from '../components/ProjectsSection';
import TestimonialsSection from '../components/TestimonialsSection';
import JoinSection from '../components/JoinSection';
import { useEffect } from 'react';

const HomePage = () => {
  useEffect(() => {
    document.title = 'NavTantra | ATL Club';
  }, []);
  
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <TestimonialsSection />
      <JoinSection />
    </>
  );
};

export default HomePage;