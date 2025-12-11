import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ProjectsSection from '@/components/ProjectsSection';
import InteractiveTerminal from '@/components/InteractiveTerminal';
import SnakeGame from '@/components/SnakeGame';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import CustomCursor from '@/components/CustomCursor';

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground scanlines">
      <CustomCursor />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <InteractiveTerminal />
        <SnakeGame />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
