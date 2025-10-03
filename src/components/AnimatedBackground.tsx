import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

interface FloatingElement {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
}

interface MousePosition {
  x: number;
  y: number;
}

export function AnimatedBackground() {
  const [elements, setElements] = useState<FloatingElement[]>([]);
  const [mousePosition, setMousePosition] = useState<MousePosition>({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const generateElements = () => {
      const newElements: FloatingElement[] = [];
      for (let i = 0; i < 25; i++) {
        newElements.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 4 + 1,
          duration: Math.random() * 20 + 15,
          delay: Math.random() * 5,
        });
      }
      setElements(newElements);
    };

    generateElements();
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };

    const handleMouseEnter = () => setIsHovered(true);
    const handleMouseLeave = () => setIsHovered(false);

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Interactive cursor glow */}
      <motion.div
        className="absolute w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.1) 0%, rgba(168, 85, 247, 0.05) 40%, transparent 70%)',
          filter: 'blur(1px)',
        }}
        animate={{
          x: mousePosition.x - 48,
          y: mousePosition.y - 48,
          scale: isHovered ? 1.2 : 1,
          opacity: isHovered ? 0.8 : 0.4,
        }}
        transition={{
          type: "spring",
          damping: 25,
          stiffness: 150,
        }}
      />

      {/* Floating elements with mouse interaction */}
      {elements.map((element) => {
        const distanceFromMouse = Math.sqrt(
          Math.pow(mousePosition.x - element.x, 2) + Math.pow(mousePosition.y - element.y, 2)
        );
        const influence = Math.max(0, 30 - distanceFromMouse) / 30;
        
        return (
          <motion.div
            key={element.id}
            className="absolute rounded-full bg-white/10 blur-sm"
            initial={{
              x: `${element.x}vw`,
              y: `${element.y}vh`,
            }}
            animate={{
              x: [
                `${element.x}vw`, 
                `${(element.x + 30 + influence * 5) % 100}vw`, 
                `${element.x}vw`
              ],
              y: [
                `${element.y}vh`, 
                `${(element.y + 20 + influence * 3) % 100}vh`, 
                `${element.y}vh`
              ],
              scale: 1 + influence * 0.5,
              opacity: 0.3 + influence * 0.4,
            }}
            transition={{
              duration: element.duration * (1 - influence * 0.3),
              repeat: Infinity,
              ease: "linear",
              delay: element.delay,
            }}
            style={{
              width: `${element.size}px`,
              height: `${element.size}px`,
            }}
          />
        );
      })}

      {/* Dynamic gradient overlays that respond to mouse */}
      <motion.div 
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(99, 102, 241, 0.08) 0%, transparent 50%)`,
        }}
        animate={{
          opacity: isHovered ? 1 : 0.6,
        }}
        transition={{ duration: 0.3 }}
      />
      
      <motion.div 
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at ${100 - mousePosition.x}% ${100 - mousePosition.y}%, rgba(168, 85, 247, 0.06) 0%, transparent 50%)`,
        }}
        animate={{
          opacity: isHovered ? 0.8 : 0.4,
        }}
        transition={{ duration: 0.5 }}
      />

      {/* Ambient light streaks */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(${mousePosition.x}deg, rgba(34, 197, 94, 0.03) 0%, transparent 30%, rgba(239, 68, 68, 0.03) 70%, transparent 100%)`,
        }}
        animate={{
          rotate: mousePosition.x * 0.1,
        }}
        transition={{ type: "spring", damping: 50, stiffness: 100 }}
      />

      {/* Subtle mesh grid overlay */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
          transform: `translate(${mousePosition.x * 0.01}px, ${mousePosition.y * 0.01}px)`,
        }}
      />

      {/* Static gradient overlays for base ambiance */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/3 via-transparent to-purple-500/3" />
      <div className="absolute inset-0 bg-gradient-to-tl from-cyan-500/2 via-transparent to-pink-500/2" />
    </div>
  );
}