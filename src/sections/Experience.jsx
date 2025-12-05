import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { experiences } from "../data/experience";

/**
 * Experience Section
 * Timeline clean untuk pengalaman kerja
 */
const Experience = () => {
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
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section
      id="experience"
      className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800/50"
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            Experience
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto mb-6" />
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Perjalanan karir dan pengalaman profesional saya.
          </p>
        </motion.div>

        {/* Timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative w-full overflow-x-auto overflow-y-hidden"
          style={{ scrollbarWidth: 'thin', WebkitOverflowScrolling: 'touch' }}
        >
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-300 dark:bg-gray-700 transform md:-translate-x-1/2" />

          {/* Experience Items */}
          <div className="space-y-12 w-full min-w-0">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                variants={itemVariants}
                className={`relative flex flex-col md:flex-row ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } items-start md:items-center w-full`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-accent rounded-full border-4 border-white dark:border-gray-800 transform md:-translate-x-1/2 z-10" />

                {/* Content Card */}
                <div
                  className={`w-full md:w-5/12 ml-12 md:ml-0 ${
                    index % 2 === 0 ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8"
                  }`}
                  style={{ maxWidth: '100%' }}
                >
                  <motion.div
                    whileHover={{ scale: 1.01 }}
                    className="bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 w-full overflow-hidden"
                    style={{ maxWidth: '100%', wordWrap: 'break-word', overflowWrap: 'break-word' }}
                  >
                    {/* Type Badge */}
                    <div className="inline-block mb-4">
                      <span className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-semibold break-words whitespace-normal">
                        {exp.type}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl sm:text-2xl font-bold mb-2 text-gray-900 dark:text-white break-words whitespace-normal">
                      {exp.title}
                    </h3>

                    {/* Company */}
                    <div className="flex items-start gap-2 mb-2 text-gray-700 dark:text-gray-300 flex-wrap">
                      <Briefcase size={18} className="flex-shrink-0 mt-0.5" />
                      <span className="font-semibold break-words whitespace-normal flex-1 min-w-0">{exp.company}</span>
                    </div>

                    {/* Location & Period */}
                    <div className="flex flex-wrap items-center gap-4 mb-4 text-sm text-gray-600 dark:text-gray-400">
                      <div className="flex items-center gap-1 flex-wrap min-w-0">
                        <MapPin size={16} className="flex-shrink-0" />
                        <span className="break-words whitespace-normal">{exp.location}</span>
                      </div>
                      <div className="flex items-center gap-1 flex-wrap min-w-0">
                        <Calendar size={16} className="flex-shrink-0" />
                        <span className="break-words whitespace-normal">{exp.period}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <ul className="space-y-2">
                      {exp.description.map((desc, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-gray-600 dark:text-gray-400"
                        >
                          <span className="text-accent mt-1 flex-shrink-0">▹</span>
                          <span className="break-words whitespace-normal flex-1 min-w-0">{desc}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;

