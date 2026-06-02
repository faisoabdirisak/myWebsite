import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Card, CardContent } from '@/components/ui/card';
import certificationsData from '@/data/certifications.json';
import { FaCertificate, FaMapMarkerAlt, FaCalendar } from 'react-icons/fa';

export default function Certifications() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="certifications" className="py-20 px-6 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold text-center mb-4">Certifications & Courses</h2>
          <div className="w-20 h-1 bg-primary-600 mx-auto mb-12"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificationsData.certifications.map((cert, index) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-xl transition-shadow">
                  <CardContent className="p-6">
                    <FaCertificate className="text-4xl text-primary-600 dark:text-primary-400 mb-4" />
                    <h3 className="text-xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                      {cert.name}
                    </h3>
                    <p className="font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      {cert.institution}
                    </p>
                    <div className="text-sm text-gray-500 dark:text-gray-400 space-y-1 mb-4">
                      <p className="flex items-center gap-2">
                        <FaMapMarkerAlt />
                        {cert.location}
                      </p>
                      <p className="flex items-center gap-2">
                        <FaCalendar />
                        {cert.date}
                      </p>
                    </div>
                    {cert.topics && cert.topics.length > 0 && (
                      <div className="mt-4">
                        <p className="font-semibold text-sm mb-2">Topics Covered:</p>
                        <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                          {cert.topics.map((topic, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="text-primary-600 dark:text-primary-400">•</span>
                              <span>{topic}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
