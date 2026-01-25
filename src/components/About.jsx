import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { FaGraduationCap, FaCheckDouble, FaBug, FaLightbulb } from 'react-icons/fa';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [githubStats, setGithubStats] = useState({
    repos: 15,
    commits: 250,
  });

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
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 },
    },
  };

  const milestones = [
    {
      icon: FaCheckDouble,
      title: 'Attention to Detail',
      description: 'Exceptional eye for UI/UX inconsistencies',
      color: '#ff9800',
    },
    {
      icon: FaBug,
      title: 'QA at YallaPlus',
      description: 'Identifying defects & enhancing product stability',
      color: '#ef4444',
    },
    {
      icon: FaLightbulb,
      title: 'Problem Solving',
      description: 'Strong analytical mindset & proactive approach',
      color: '#fdd835',
    },
    {
      icon: FaGraduationCap,
      title: 'MIS Graduate 2026',
      description: 'New Cairo Higher Institute',
      color: '#a855f7',
    },
  ];

  const values = [
    'Detail-oriented QA thinking',
    'Comprehensive Bug Reporting',
    'User-Centric Testing',
    'Continuous Improvement',
    'Adaptability & Fast Learning',
    'Effective Communication',
  ];

  return (
    <section id="about" className="py-20 bg-dark-900" ref={ref}>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        {/* Section Header */}
        <motion.div variants={itemVariants} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-accent-purple mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Profile Card */}
          <motion.div variants={itemVariants} className="space-y-6">
            <div className="glass rounded-2xl p-8 text-center">
              <div className="w-48 h-48 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary-500 to-accent-purple p-1">
                <div className="w-full h-full rounded-full bg-dark-900 flex items-center justify-center">
                  <span className="text-6xl font-bold gradient-text">MA</span>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-gray-200 mb-2">Mahmoud Ahmed Ammar</h3>
              <p className="text-primary-500 font-medium mb-4">Junior QA Engineer & Frontend Developer</p>

              {/* Quick Stats/Badges */}
              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="glass rounded-lg p-4">
                  <div className="text-2xl font-bold gradient-text">QA</div>
                  <div className="text-xs text-gray-400">Specialist</div>
                </div>
                <div className="glass rounded-lg p-4">
                  <div className="text-2xl font-bold gradient-text">Frontend</div>
                  <div className="text-xs text-gray-400">Developer</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Story & Milestones */}
          <motion.div variants={itemVariants} className="space-y-8">
            {/* Professional Summary */}
            <div className="glass rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-200 mb-4">Professional Summary</h3>
              <p className="text-gray-400 leading-relaxed mb-4">
                Highly motivated and detail-oriented Junior QA Engineer with proven experience in
                identifying, documenting, and resolving software defects. Currently serving as a QA Tester at
                YallaPlus, actively contributing to enhancing product stability and user satisfaction.
              </p>
              <p className="text-gray-400 leading-relaxed">
                Possesses a strong analytical mindset and a proactive approach to ensuring high-quality software
                delivery. Proficient in translating complex technical specifications into comprehensive test
                cases and writing professional bug reports.
              </p>
            </div>

            {/* Milestones */}
            <div className="space-y-4">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ x: 10 }}
                  className="glass rounded-xl p-6 flex items-start gap-4 cursor-pointer hover:bg-dark-800 transition-colors duration-200"
                >
                  <div
                    className="p-3 rounded-lg bg-dark-800"
                    style={{ color: milestone.color }}
                  >
                    <milestone.icon size={24} />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-200 mb-1">
                      {milestone.title}
                    </h4>
                    <p className="text-gray-400 text-sm">{milestone.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Core Values */}
            <div className="glass rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-200 mb-4">Key Strengths</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {values.map((value, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="flex items-center gap-2 text-gray-400"
                  >
                    <FaCheckDouble className="text-accent-green flex-shrink-0" size={16} />
                    <span className="text-sm">{value}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;