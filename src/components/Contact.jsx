import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaLinkedin, FaGithub, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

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

  const socialLinks = [
    {
      name: 'LinkedIn',
      icon: FaLinkedin,
      href: 'https://www.linkedin.com/in/mahmoud-ammar-784238319?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
      color: '#0077B5',
      description: 'Connect professionally',
    },
    {
      name: 'GitHub',
      icon: FaGithub,
      href: 'https://github.com/mahmoud-ammar584',
      color: '#ffffff',
      description: 'View my code',
    },
    {
      name: 'Email',
      icon: FaEnvelope,
      href: 'mailto:mahmoudammar584@gmail.com',
      color: '#EA4335',
      description: 'mahmoudammar584@gmail.com',
    },
  ];

  const contactInfo = [
    {
      icon: FaPhone,
      label: 'Phone',
      value: '+20 1113945587',
      href: 'tel:+201113945587',
    },
    {
      icon: FaMapMarkerAlt,
      label: 'Location',
      value: 'Egypt',
      href: null,
    },
  ];

  return (
    <section id="contact" className="py-20 bg-dark-900" ref={ref}>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        {/* Section Header */}
        <motion.div variants={itemVariants} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-accent-purple mx-auto rounded-full mb-4" />
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Ready to collaborate? Let's build something amazing together
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: Contact Info */}
          <motion.div variants={itemVariants} className="space-y-8">
            <div className="glass rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-200 mb-6">
                Contact Information
              </h3>

              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-4"
                  >
                    <div className="w-12 h-12 rounded-full bg-primary-500/20 flex items-center justify-center flex-shrink-0">
                      <info.icon className="text-primary-400" size={20} />
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">{info.label}</p>
                      {info.href ? (
                        <a
                          href={info.href}
                          className="text-gray-200 hover:text-primary-400 transition-colors"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-gray-200">{info.value}</p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Additional Message */}
            <div className="glass rounded-2xl p-8 bg-gradient-to-br from-primary-500/10 to-accent-purple/10 border border-primary-500/20">
              <h3 className="text-xl font-bold text-gray-200 mb-3">
                Open to Opportunities
              </h3>
              <p className="text-gray-400 leading-relaxed">
                I'm currently available for freelance projects and full-time positions. 
                Whether you have a project in mind or just want to chat about web development, 
                feel free to reach out!
              </p>
            </div>
          </motion.div>

          {/* Right: Social Links */}
          <motion.div variants={itemVariants} className="space-y-6">
            {socialLinks.map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02, x: 10 }}
                whileTap={{ scale: 0.98 }}
                className="glass rounded-2xl p-8 flex items-center gap-6 hover:bg-dark-800 transition-all duration-300 group"
              >
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300"
                  style={{ backgroundColor: `${social.color}20` }}
                >
                  <social.icon
                    size={32}
                    style={{ color: social.color }}
                  />
                </div>

                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-200 mb-1 group-hover:text-primary-400 transition-colors">
                    {social.name}
                  </h3>
                  <p className="text-gray-400 text-sm">{social.description}</p>
                </div>

                <div className="text-gray-600 group-hover:text-primary-400 transition-colors">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </motion.a>
            ))}

            {/* Final CTA */}
            <motion.div
              variants={itemVariants}
              className="glass rounded-2xl p-8 text-center bg-gradient-to-br from-primary-500/20 to-accent-purple/20 border border-primary-500/30"
            >
              <h3 className="text-2xl font-bold gradient-text mb-4">
                Let's Work Together
              </h3>
              <p className="text-gray-400 mb-6">
                Have a project in mind? I'm just one click away!
              </p>
              <motion.a
                href="mailto:mahmoudammar584@gmail.com"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block btn-primary bg-primary-500 hover:bg-primary-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg shadow-primary-500/50"
              >
                Send Message →
              </motion.a>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Note */}
        <motion.div
          variants={itemVariants}
          className="text-center mt-16 text-gray-500 text-sm"
        >
          <p>
            Response time: Usually within 24 hours ⚡
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Contact;