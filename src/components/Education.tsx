import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Card, CardContent } from './ui/card';
import { GraduationCap, Calendar } from 'lucide-react';

const educationData = [
  {
    institution: 'Easwari Engineering College',
    degree: 'B.Tech Artificial Intelligence And Data Science',
    duration: '2023 - 2027',
    details: 'CGPA (present) - 8.3',
    type: 'Undergraduate',
  },
  {
    institution: 'Chinmaya Vidyalaya Sr Sec School',
    degree: 'Higher Secondary Education',
    duration: '2009 - 2023',
    details: ['10th Board - 84.2%', '12th Board - 88%'],
    type: 'School',
  },
];

export function Education() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="education" className="py-20 px-6 relative">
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
            Education
          </motion.h2>
          
          <div className="max-w-4xl mx-auto space-y-8">
            {educationData.map((edu, index) => (
              <motion.div
                key={edu.institution}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.4 + index * 0.2 }}
              >
                <Card className="bg-white/5 border-white/10 hover:bg-white/10 transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="mt-1">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-white/10 rounded-full flex items-center justify-center">
                          <GraduationCap className="w-6 h-6" />
                        </div>
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                          <h3 className="text-xl mb-1 sm:mb-0">{edu.institution}</h3>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Calendar className="w-4 h-4" />
                            {edu.duration}
                          </div>
                        </div>
                        
                        <p className="text-muted-foreground mb-3">{edu.degree}</p>
                        
                        <div className="space-y-2">
                          {Array.isArray(edu.details) ? (
                            edu.details.map((detail, detailIndex) => (
                              <div key={detailIndex} className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-blue-500 rounded-full" />
                                <span className="text-sm">{detail}</span>
                              </div>
                            ))
                          ) : (
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 bg-blue-500 rounded-full" />
                              <span className="text-sm">{edu.details}</span>
                            </div>
                          )}
                        </div>
                        
                        <div className="mt-4">
                          <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs">
                            {edu.type}
                          </span>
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
            transition={{ duration: 0.8, delay: 1 }}
            className="mt-12 text-center"
          >
            <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-white/10 rounded-2xl p-6 max-w-2xl mx-auto">
              <h3 className="text-lg mb-3">Academic Focus</h3>
              <p className="text-muted-foreground leading-relaxed">
                Currently pursuing B.Tech in Artificial Intelligence and Data Science, 
                with a strong foundation in mathematics, programming, and analytical thinking 
                developed through comprehensive secondary education.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}