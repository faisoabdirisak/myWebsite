import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Card, CardContent } from '@/components/ui/card';
import experienceData from '@/data/experience.json';
import { FaBriefcase, FaMapMarkerAlt, FaCalendar } from 'react-icons/fa';

export default function Experience() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="experience" className="py-20 px-6 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold text-center mb-4">Work Experience</h2>
          <div className="w-20 h-1 bg-primary-600 mx-auto mb-12"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {experienceData.experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-xl transition-shadow">
                  <CardContent className="p-6">
                    {/* Company header */}
                    <FaBriefcase className="text-4xl text-primary-600 dark:text-primary-400 mb-3" />
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                      {exp.company}
                    </h3>
                    <div className="text-sm text-gray-500 dark:text-gray-400 space-y-1 mb-5">
                      <p className="flex items-center gap-2">
                        <FaMapMarkerAlt />
                        {exp.location}
                      </p>
                      <p className="flex items-center gap-2">
                        <FaCalendar />
                        {exp.period}
                      </p>
                    </div>

                    {/* Roles — hierarchical */}
                    <div className="space-y-5">
                      {exp.roles.map((role, roleIdx) => (
                        <div key={roleIdx} className="relative pl-4 border-l-2 border-primary-400 dark:border-primary-600">
                          <h4 className="font-semibold text-primary-600 dark:text-primary-400 text-base">
                            {role.title}
                          </h4>
                          <p className="text-xs text-gray-400 dark:text-gray-500 mb-2">{role.period}</p>
                          <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                            {role.responsibilities.map((resp, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <span className="text-primary-600 dark:text-primary-400 mt-0.5 shrink-0">▸</span>
                                <span>{resp}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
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
