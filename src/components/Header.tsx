import { motion } from 'motion/react';
import { Button } from './ui/button';

export function Header() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-white/10"
    >
      <div className="container mx-auto px-6 py-4">
        <nav className="flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl font-medium"
          >
            Portfolio
          </motion.div>
          
          <div className="hidden md:flex items-center space-x-6">
            {['About', 'Education', 'Experience', 'Projects', 'Skills', 'Contact'].map((item, index) => (
              <motion.button
                key={item}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index + 0.3 }}
                onClick={() => scrollToSection(
                  item === 'Experience' ? 'work-experience' : item.toLowerCase()
                )}
                className="text-muted-foreground hover:text-foreground transition-colors text-sm"
              >
                {item}
              </motion.button>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <Button 
              variant="outline" 
              onClick={() => scrollToSection('contact')}
              className="bg-white/5 border-white/20 hover:bg-white/10"
            >
              Get in Touch
            </Button>
          </motion.div>
        </nav>
      </div>
    </motion.header>
  );
}