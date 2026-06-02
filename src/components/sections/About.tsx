import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Card, CardContent } from '@/components/ui/card';
import personalData from '@/data/personal.json';
import educationData from '@/data/education.json';
import profilePhoto from '@/assets/LinkedIn Profile.png';
import { FaGraduationCap, FaMapMarkerAlt, FaEnvelope, FaPhone } from 'react-icons/fa';

export default function About() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="about" className="py-20 px-6 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold text-center mb-4">About Me</h2>
          <div className="w-20 h-1 bg-primary-600 mx-auto mb-12"></div>

          {/* Top row: photo + bio */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12 items-start">
            {/* Photo & quick info */}
            <div className="flex flex-col items-center gap-5">
              <img
                src={profilePhoto}
                alt={personalData.name}
                className="w-52 h-52 object-cover rounded-2xl shadow-xl border-4 border-primary-500 dark:border-primary-400"
              />
              <div className="space-y-2 w-full text-sm">
                <div className="flex items-center gap-3">
                  <FaMapMarkerAlt className="text-primary-600 shrink-0" />
                  <span className="text-gray-700 dark:text-gray-300">{personalData.location}</span>
                </div>
                <div className="flex items-center gap-3">
                  <FaEnvelope className="text-primary-600 shrink-0" />
                  <a
                    href={`mailto:${personalData.email}`}
                    className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors break-all"
                  >
                    {personalData.email}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <FaPhone className="text-primary-600 shrink-0" />
                  <span className="text-gray-700 dark:text-gray-300">{personalData.phone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <FaGraduationCap className="text-primary-600 shrink-0" />
                  <span className="text-gray-700 dark:text-gray-300">Open to Relocation</span>
                </div>
              </div>
            </div>

            {/* Bio — spans 2 columns */}
            <div className="md:col-span-2 space-y-4">
              <h3 className="text-2xl font-semibold">Who I Am</h3>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
                {personalData.aboutBio}
              </p>
            </div>
          </div>

          {/* Bottom row: education */}
          <div>
            <h3 className="text-2xl font-semibold mb-6">Education</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {educationData.education.map((edu) => (
                <Card key={edu.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <h4 className="font-bold text-lg text-primary-600 dark:text-primary-400">
                      {edu.degree}
                    </h4>
                    <p className="text-gray-700 dark:text-gray-300 font-semibold mt-1">
                      {edu.institution}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{edu.location}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {edu.expectedGraduation ? `Expected ${edu.expectedGraduation}` : edu.graduationDate}
                    </p>
                    {edu.description && (
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">{edu.description}</p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
