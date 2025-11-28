import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import skillsData from '../data/skills.json';
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaMobileAlt,
  FaReact,
  FaGithub,
  FaChrome,
  FaNpm,
  FaUniversalAccess,
  FaFigma,
  FaCubes,
  FaBolt,
  FaGlobe,
} from 'react-icons/fa';
import { SiVite, SiTailwindcss, SiFramer } from 'react-icons/si';

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const iconMap = {
    FaHtml5,
    FaCss3Alt,
    FaJs,
    FaMobileAlt,
    FaReact,
    SiVite,
    SiTailwindcss,
    SiFramer,
    FaGithub,
    FaChrome,
    FaNpm,
    FaUniversalAccess,
    FaFigma,
    FaCubes,
    FaBolt,
    FaGlobe,
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="skills" className="py-20 bg-dark-950" ref={ref}>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        {/* Section Header */}
        <motion.div variants={itemVariants} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Skills & <span className="gradient-text">Expertise</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-accent-purple mx-auto rounded-full mb-4" />
          <p className="text-gray-400 max-w-2xl mx-auto">
            A comprehensive toolkit of modern web technologies and development practices
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillsData.categories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              variants={itemVariants}
              className="glass rounded-2xl p-8 hover:bg-dark-800 transition-colors duration-300"
            >
              {/* Category Title */}
              <h3 className="text-2xl font-bold text-gray-200 mb-6 flex items-center gap-3">
                <span className="w-2 h-8 bg-gradient-to-b from-primary-500 to-accent-purple rounded-full" />
                {category.title}
              </h3>

              {/* Skills List */}
              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => {
                  const IconComponent = iconMap[skill.icon];
                  
                  return (
                    <motion.div
                      key={skillIndex}
                      whileHover={{ x: 5 }}
                      className="group"
                    >
                      {/* Skill Header */}
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          {IconComponent && (
                            <IconComponent
                              size={24}
                              style={{ color: skill.color }}
                              className="group-hover:scale-110 transition-transform duration-200"
                            />
                          )}
                          <span className="text-gray-300 font-medium">
                            {skill.name}
                            {skill.featured && (
                              <span className="ml-2 text-xs bg-primary-500/20 text-primary-400 px-2 py-1 rounded-full">
                                Featured
                              </span>
                            )}
                          </span>
                        </div>
                        <span className="text-primary-400 font-semibold text-sm">
                          {skill.level}%
                        </span>
                      </div>

                      {/* Progress Bar */}
                      <div className="w-full h-2 bg-dark-800 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                          transition={{ duration: 1, delay: categoryIndex * 0.1 + skillIndex * 0.05 }}
                          className="h-full rounded-full relative"
                          style={{
                            background: `linear-gradient(90deg, ${skill.color}dd, ${skill.color})`,
                          }}
                        >
                          {/* Animated Shine Effect */}
                          <motion.div
                            animate={{
                              x: ['-100%', '100%'],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              ease: 'linear',
                            }}
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                          />
                        </motion.div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          variants={itemVariants}
          className="text-center mt-12"
        >
          <p className="text-gray-400 mb-4">
            Always learning and staying current with the latest web technologies
          </p>
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block glass hover:bg-dark-800 text-primary-400 px-8 py-3 rounded-full font-semibold border border-primary-500/30"
          >
            See These Skills in Action →
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Skills;