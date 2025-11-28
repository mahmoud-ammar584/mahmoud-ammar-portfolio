import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import experienceData from '../data/experience.json';
import {
  FaCode,
  FaGraduationCap,
  FaReact,
  FaRocket,
  FaGithub,
  FaInfinity,
} from 'react-icons/fa';

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const iconMap = {
    FaCode,
    FaGraduationCap,
    FaReact,
    FaRocket,
    FaGithub,
    FaInfinity,
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { x: -50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="experience" className="py-20 bg-dark-950" ref={ref}>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        {/* Section Header */}
        <motion.div variants={itemVariants} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="gradient-text">Journey</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-accent-purple mx-auto rounded-full mb-4" />
          <p className="text-gray-400 max-w-2xl mx-auto">
            A timeline of continuous growth, learning, and technical milestones
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-primary-500 via-accent-purple to-accent-green" />

          {/* Timeline Items */}
          <div className="space-y-12">
            {experienceData.map((item, index) => {
              const IconComponent = iconMap[item.icon];
              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={item.id}
                  variants={itemVariants}
                  className={`relative flex items-center ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  } flex-row`}
                >
                  {/* Content Card */}
                  <div className={`w-full md:w-5/12 ${isLeft ? 'md:text-right' : 'md:text-left'} ml-16 md:ml-0`}>
                    <motion.div
                      whileHover={{ scale: 1.02, y: -5 }}
                      className="glass rounded-2xl p-6 hover:bg-dark-800 transition-all duration-300"
                    >
                      {/* Year Badge */}
                      <div className={`inline-block mb-3 ${isLeft ? 'md:float-right md:ml-4' : 'md:float-left md:mr-4'}`}>
                        <span className="bg-primary-500/20 text-primary-400 px-4 py-1 rounded-full text-sm font-semibold">
                          {item.year}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-gray-200 mb-2">
                        {item.title}
                      </h3>
                      
                      <p className="text-gray-400 text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </motion.div>
                  </div>

                  {/* Center Icon */}
                  <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 flex items-center justify-center">
                    <motion.div
                      whileHover={{ scale: 1.2, rotate: 360 }}
                      transition={{ duration: 0.5 }}
                      className="w-16 h-16 rounded-full glass flex items-center justify-center border-4 border-dark-950 z-10"
                      style={{ backgroundColor: `${item.color}20` }}
                    >
                      {IconComponent && (
                        <IconComponent
                          size={24}
                          style={{ color: item.color }}
                        />
                      )}
                    </motion.div>
                  </div>

                  {/* Spacer for opposite side */}
                  <div className="hidden md:block w-5/12" />
                </motion.div>
              );
            })}
          </div>

          {/* End Indicator */}
          <motion.div
            variants={itemVariants}
            className="relative flex justify-center mt-12"
          >
            <div className="w-16 h-16 rounded-full glass flex items-center justify-center border-4 border-dark-950 bg-accent-green/20">
              <FaRocket size={24} className="text-accent-green" />
            </div>
          </motion.div>
        </div>

        {/* Bottom Message */}
        <motion.div
          variants={itemVariants}
          className="text-center mt-12"
        >
          <p className="text-gray-400 text-lg">
            The journey continues... 🚀
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Experience;