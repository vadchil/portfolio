import { motion } from "framer-motion";
import { skills } from "../data/skills";

/**
 * About Section
 * Deskripsi singkat + skills dalam bentuk icon grid
 */
const About = () => {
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section
      id="about"
      className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800/50"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            About Me
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto mb-6" />
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Seorang developer yang selalu ingin belajar teknologi baru dan 
            mengimplementasikannya dalam project yang meaningful.
          </p>
        </motion.div>

        {/* Description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16 max-w-4xl mx-auto"
        >
          <div className="prose prose-lg dark:prose-invert mx-auto text-center">
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Saya memiliki pengalaman lebih dari 3 tahun dalam pengembangan aplikasi web. 
              Fokus utama saya adalah membuat aplikasi yang tidak hanya berfungsi dengan baik, 
              tetapi juga memberikan pengalaman pengguna yang luar biasa. Saya percaya bahwa 
              teknologi harus digunakan untuk menyelesaikan masalah nyata dan membuat hidup 
              lebih mudah.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
              Selain coding, saya juga aktif dalam komunitas developer dan sering berbagi 
              pengetahuan melalui blog dan social media. Saya selalu terbuka untuk kolaborasi 
              dan project menarik.
            </p>
          </div>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6"
        >
          {skills.map((skill) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.id}
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 text-center group"
              >
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-accent/10 dark:bg-accent/20 rounded-lg group-hover:bg-accent/20 dark:group-hover:bg-accent/30 transition-colors">
                    <Icon
                      size={32}
                      className="text-accent"
                    />
                  </div>
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                  {skill.name}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {skill.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default About;

