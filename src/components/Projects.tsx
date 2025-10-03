import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { ExternalLink, Github, ChevronLeft, ChevronRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const projects = [
  {
    title: 'Food Risk Predictor',
    description: 'An intelligent web app that predicts health risks of food combinations using hybrid AI models, powered by FastAPI, Streamlit, and LightGBM.',
    image: 'https://images.unsplash.com/photo-1758874960324-856f4f052273?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwbWl4aW5nJTIwY29va2luZyUyMGluZ3JlZGllbnRzfGVufDF8fHx8MTc1OTQyODM4OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    technologies: ['FastAPI', 'Streamlit', 'LightGBM', 'Python', 'Pandas', 'NumPy'],
    github: 'https://github.com/Kavin070/foodriskpredictor',
    live: 'https://foodriskpredictor-vfabauzcxduvyroy3rdzdd.streamlit.app/',
  },
  {
    title: 'Buzzline',
    description: 'An interactive computer vision–based buzz wire game using OpenCV and MediaPipe, featuring real-time hand tracking, scoreboards, and multi-level gameplay.',
    image: 'https://images.unsplash.com/photo-1634454686481-dff1eaa44c21?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXp6d2lyZSUyMGdhbWUlMjBlbGVjdHJvbmljfGVufDF8fHx8MTc1OTQyODM5MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    technologies: ['OpenCV', 'MediaPipe', 'Flask', 'JavaScript', 'Pygame'],
    github: 'https://github.com/Kavin070/buzzline',
    live: 'https://buzzline-app-dasqimngwdk7ze8nn4fjmf.streamlit.app/',
  },
  {
    title: 'Electricity Bill Prediction',
    description: 'A predictive model using Random Forest to forecast monthly electricity bills based on historical consumption, with Flask web app and Power BI dashboards for visualization.',
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxlbGVjdHJpY2l0eSUyMGVuZXJneXxlbnwwfHx8fDE3NTkzODkwMzB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    technologies: ['Flask', 'Power BI', 'Random Forest', 'Python', 'scikit-learn'],
    github: 'https://github.com/Kavin070',
    live: '#',
  },
  {
    title: 'Port Entry-Exit Dashboard',
    description: 'An admin-user dashboard system for managing port entries/exits with authentication, CRUD features, and predictive analytics for analyzing port traffic patterns.',
    image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0JTIwc2hpcHxlbnwwfHx8fDE3NTkzODkwMzB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    technologies: ['Django', 'MySQL', 'Pandas', 'Matplotlib', 'Python'],
    github: 'https://github.com/Kavin070',
    live: '#',
  },
];

export function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [currentProject, setCurrentProject] = useState(0);

  const nextProject = () => {
    setCurrentProject((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    setCurrentProject((prev) => (prev - 1 + projects.length) % projects.length);
  };

  return (
    <section id="projects" className="py-20 px-6 relative">
      <div className="container mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.h2 
            className="text-4xl md:text-5xl mb-16 text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Featured Projects
          </motion.h2>
          
          {/* Project Carousel */}
          <div className="relative max-w-5xl mx-auto">
            {/* Navigation Arrows */}
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              onClick={prevProject}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 p-3 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-colors backdrop-blur-sm"
              aria-label="Previous project"
            >
              <ChevronLeft className="w-6 h-6" />
            </motion.button>

            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              onClick={nextProject}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 p-3 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-colors backdrop-blur-sm"
              aria-label="Next project"
            >
              <ChevronRight className="w-6 h-6" />
            </motion.button>

            {/* Project Display */}
            <div className="overflow-hidden rounded-2xl">
              <motion.div
                className="flex"
                animate={{ x: `-${currentProject * 100}%` }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
              >
                {projects.map((project, index) => (
                  <motion.div
                    key={project.title}
                    className="w-full flex-shrink-0 px-8"
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.6 }}
                  >
                    <Card className="bg-white/5 border-white/10 hover:bg-white/10 transition-all duration-300 group overflow-hidden mx-auto max-w-2xl">
                      <div className="relative overflow-hidden">
                        <ImageWithFallback
                          src={project.image}
                          alt={project.title}
                          className="w-full h-64 md:h-80 object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </div>
                      
                      <CardContent className="p-8">
                        <h3 className="text-2xl mb-4">{project.title}</h3>
                        <p className="text-muted-foreground mb-6 leading-relaxed text-lg">
                          {project.description}
                        </p>
                        
                        <div className="flex flex-wrap gap-2 mb-8">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-sm"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                        
                        <div className="flex gap-4">
                          <Button
                            variant="outline"
                            asChild
                            className="border-white/20 hover:bg-white/5"
                          >
                            <a href={project.github} className="flex items-center gap-2">
                              <Github className="w-5 h-5" />
                              View Code
                            </a>
                          </Button>
                          <Button
                            asChild
                            className="bg-white text-black hover:bg-white/90"
                          >
                            <a href={project.live} className="flex items-center gap-2">
                              <ExternalLink className="w-5 h-5" />
                              Live Demo
                            </a>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Project Indicators */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex justify-center items-center gap-3 mt-8"
            >
              {projects.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentProject(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentProject
                      ? 'bg-white scale-125'
                      : 'bg-white/30 hover:bg-white/50'
                  }`}
                  aria-label={`Go to project ${index + 1}`}
                />
              ))}
            </motion.div>

            {/* Project Counter */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 1 }}
              className="text-center mt-4 text-muted-foreground"
            >
              {currentProject + 1} / {projects.length}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}