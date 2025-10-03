import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';

const skillCategories = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', level: 90 },
      { name: 'CSS', level: 85 },
      { name: 'JavaScript', level: 80 },
      { name: 'React', level: 80},
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Python', level: 90 },
      { name: 'Flask', level: 90 },
      { name: 'FastAPI', level: 80 },
      { name: 'Django', level: 85 },
      { name: 'MySQL', level: 85 },
      { name: 'Node.js', level: 80 },
    ],
  },
  {
    title: 'Tools & Design',
    skills: [
      { name: 'Figma', level: 85 },
      { name: 'Docker', level: 75 },
      { name: 'AWS', level: 70 },
      { name: 'Git', level: 95 },
      { name: 'Vercel', level: 90 },
    ],
  },
  {
    title: 'Core Programming',
    skills: [
      { name: 'Java', level: 90 },
      { name: 'C', level: 80 },
      { name: 'C++', level: 75 },
    ],
  },
  {
    title: 'Tools & Data',
    skills: [
      { name: 'Power BI', level: 85 },
      { name: 'Streamlit', level: 80 },
      { name: 'Excel', level: 80 },
      { name: 'Git/GitHub', level: 90 },
      { name: 'VS Code', level: 85 },
      { name: 'Docker', level: 70 },
      { name: 'Google Colab', level: 80 },
      { name: 'Jupyter Notebook', level: 85 },
      { name: 'Render', level: 75 },
    ],
  },
  {
    title: 'Libraries & AI',
    skills: [
      { name: 'NumPy', level: 90 },
      { name: 'pandas', level: 90 },
      { name: 'OpenCV', level: 90 },
      { name: 'scikit-learn', level: 85 },
      { name: 'TensorFlow/Keras', level: 85 },
      { name: 'PyTorch', level: 75 },
      { name: 'Matplotlib', level: 85 },
      { name: 'Seaborn', level: 80 },
      { name: 'scikit-image', level: 75 },
    ],
  },
];

export function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-20 px-6 relative">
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
            Skills & Expertise
          </motion.h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.4 + categoryIndex * 0.2 }}
                className="bg-white/5 border border-white/10 rounded-2xl p-6"
              >
                <h3 className="text-2xl mb-6 text-center">{category.title}</h3>
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ 
                        duration: 0.6, 
                        delay: 0.6 + categoryIndex * 0.2 + skillIndex * 0.1 
                      }}
                    >
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm">{skill.name}</span>
                        <span className="text-xs text-muted-foreground">{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
                          initial={{ width: 0 }}
                          animate={isInView ? { width: `${skill.level}%` } : {}}
                          transition={{ 
                            duration: 1, 
                            delay: 0.8 + categoryIndex * 0.2 + skillIndex * 0.1,
                            ease: "easeOut"
                          }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="mt-16 text-center"
          >
            <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-white/10 rounded-2xl p-8 max-w-2xl mx-auto">
              <h3 className="text-xl mb-4">Always Learning</h3>
              <p className="text-muted-foreground leading-relaxed">
                I believe in continuous growth and staying updated with the latest technologies. 
                Currently exploring AI integration, Web3 development, and advanced animation techniques.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}