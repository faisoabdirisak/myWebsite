import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Badge } from '@/components/ui/badge';
import skillsData from '@/data/skills.json';
import {
  FaCode, FaDesktop, FaServer, FaDatabase, FaCloud,
  FaCogs, FaNetworkWired, FaLayerGroup, FaTools, FaBook,
} from 'react-icons/fa';

const iconMap: Record<string, React.ReactNode> = {
  code:     <FaCode className="text-2xl" />,
  monitor:  <FaDesktop className="text-2xl" />,
  server:   <FaServer className="text-2xl" />,
  database: <FaDatabase className="text-2xl" />,
  cloud:    <FaCloud className="text-2xl" />,
  settings: <FaCogs className="text-2xl" />,
  network:  <FaNetworkWired className="text-2xl" />,
  layers:   <FaLayerGroup className="text-2xl" />,
  tool:     <FaTools className="text-2xl" />,
  book:     <FaBook className="text-2xl" />,
};

export default function Skills() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="skills" className="py-20 px-6 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold text-center mb-4">Skills & Technologies</h2>
          <div className="w-20 h-1 bg-primary-600 mx-auto mb-12"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillsData.categories.map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-primary-600 dark:text-primary-400">
                    {iconMap[category.icon] ?? <FaCode className="text-2xl" />}
                  </span>
                  <h3 className="text-lg font-bold text-primary-600 dark:text-primary-400">
                    {category.name}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <Badge key={skill} variant="secondary" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
