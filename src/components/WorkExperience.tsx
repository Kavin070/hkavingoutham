import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Card, CardContent } from './ui/card';
import { Briefcase, Calendar, MapPin, Clock } from 'lucide-react';

const workExperience = [
  {
    company: 'SAITECK ERP SOLUTIONS',
    position: 'Web Developer',
    location: 'Chennai',
    duration: 'MAY 2025 - JUNE 2025',
    type: 'On site',
    workDuration: '30 days',
    responsibilities: [
      'Developed and maintained web modules using Django, HTML, CSS, and JavaScript for ERP applications.',
      'Integrated MySQL databases with Django ORM for storing and retrieving real-time business data.',
      'Implemented CRUD operations and optimized UI/UX for better performance.',
    ],
  },
  {
    company: 'VLOG INNOVATIONS',
    position: 'Data Analyst',
    location: 'Chennai',
    duration: 'DEC 2024 - DEC 2024',
    type: 'Hybrid',
    workDuration: '15 days',
    responsibilities: [
      'Gained hands-on experience with POWER BI and Excel by designing interactive dashboards and data visualizations',
      'Worked as a team to create the Electricity Bill prediction Web Application.',
      'Collaborated with senior analysts to build interactive data visualization solutions that improved decision-making speed.'
    ],
  },
];

export function WorkExperience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="work-experience" className="py-20 px-6 relative">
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
            Work Experience
          </motion.h2>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mb-8"
          >
            <h3 className="text-2xl mb-8 text-center text-muted-foreground">Internships</h3>
          </motion.div>
          
          <div className="max-w-4xl mx-auto space-y-8">
            {workExperience.map((work, index) => (
              <motion.div
                key={work.company}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.4 + index * 0.2 }}
              >
                <Card className="bg-white/5 border-white/10 hover:bg-white/10 transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="mt-1">
                        <div className="w-12 h-12 bg-gradient-to-br from-green-500/20 to-blue-500/20 border border-white/10 rounded-full flex items-center justify-center">
                          <Briefcase className="w-6 h-6" />
                        </div>
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
                          <div>
                            <h3 className="text-xl mb-1">{work.company}</h3>
                            <p className="text-muted-foreground">{work.position}</p>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground mt-2 lg:mt-0">
                            <Calendar className="w-4 h-4" />
                            {work.duration}
                          </div>
                        </div>
                        
                        <div className="flex flex-wrap items-center gap-4 mb-4">
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <MapPin className="w-4 h-4" />
                            {work.location}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Clock className="w-4 h-4" />
                            Duration - {work.workDuration}
                          </div>
                          <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs">
                            {work.type}
                          </span>
                        </div>
                        
                        <div className="space-y-2">
                          {work.responsibilities.map((responsibility, respIndex) => (
                            <motion.div
                              key={respIndex}
                              initial={{ opacity: 0, x: -20 }}
                              animate={isInView ? { opacity: 1, x: 0 } : {}}
                              transition={{ 
                                duration: 0.6, 
                                delay: 0.6 + index * 0.2 + respIndex * 0.1 
                              }}
                              className="flex items-start gap-3"
                            >
                              <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                              <span className="text-sm leading-relaxed">{responsibility}</span>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="mt-12 text-center"
          >
            <div className="bg-gradient-to-r from-green-500/10 to-blue-500/10 border border-white/10 rounded-2xl p-6 max-w-2xl mx-auto">
              <h3 className="text-lg mb-3">Professional Growth</h3>
              <p className="text-muted-foreground leading-relaxed">
                Through these internship experiences, I've gained practical knowledge in both 
                web development and data analysis, working with modern tools and technologies 
                in real-world project environments.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}