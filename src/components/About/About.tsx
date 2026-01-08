import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, GraduationCap, Briefcase, User, Award } from 'lucide-react';
import Timeline from './Timeline';
import { educationData, experienceData } from '../../constants/resumeData';

interface AboutProps {
  detailed?: boolean;
}

const About = ({ detailed = false }: AboutProps) => {
  const [activeTab, setActiveTab] = useState('education');

  return (
    <section id="about" className="section bg-white dark:bg-slate-900">
      <div className="container">
        {!detailed && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
          </motion.div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Profile Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              <div className="relative z-10 overflow-hidden rounded-lg shadow-xl">
                <img
                  src="https://images.pexels.com/photos/6325954/pexels-photo-6325954.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260"
                  alt="About Grish Tidke"
                  className="w-full h-auto transform transition-transform duration-500 hover:scale-110"
                />
              </div>
              
              {/* Background decorative elements */}
              <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-blue-100 dark:bg-slate-800 rounded-lg -z-10"></div>
              
              {/* Stats boxes */}
              <motion.div 
                className="absolute -top-6 -left-6 bg-white dark:bg-slate-800 p-4 rounded-lg shadow-lg flex items-center space-x-2"
                whileHover={{ y: -5 }}
              >
                <Calendar className="text-blue-600 w-5 h-5" />
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Experience</p>
                  <p className="font-bold">6 months</p>
                </div>
              </motion.div>
              
              <motion.div 
                className="absolute -bottom-6 left-12 bg-white dark:bg-slate-800 p-4 rounded-lg shadow-lg flex items-center space-x-2"
                whileHover={{ y: -5 }}
              >
                <Award className="text-blue-600 w-5 h-5" />
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Projects</p>
                  <p className="font-bold">5+ Completed</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold mb-4">Hello, I'm <span className="text-blue-600">Girish Tidke</span></h3>
            <h4 className="text-xl font-medium mb-6 text-slate-700 dark:text-slate-300">Frontend Developer & UI/UX Designer</h4>
            
            <p className="text-slate-600 dark:text-slate-400 mb-6">
              I'm a passionate web developer with expertise in creating responsive, user-friendly web applications. I specialize in frontend technologies like React, TypeScript, and modern CSS frameworks.
            </p>
            
            <p className="text-slate-600 dark:text-slate-400 mb-8">
              My approach combines clean code principles with an eye for design, ensuring that the applications I build are not only functional but also visually appealing and intuitive to use. I'm constantly learning and exploring new technologies to stay at the forefront of web development.
            </p>
            
            {/* Tabs */}
            <div className="mb-6">
              <div className="flex border-b border-slate-200 dark:border-slate-700 mb-6">
                <button
                  className={`px-4 py-2 font-medium text-sm ${
                    activeTab === 'education'
                      ? 'text-blue-600 border-b-2 border-blue-600'
                      : 'text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-600'
                  }`}
                  onClick={() => setActiveTab('education')}
                >
                  <div className="flex items-center space-x-2">
                    <GraduationCap className="w-4 h-4" />
                    <span>Education</span>
                  </div>
                </button>
                <button
                  className={`px-4 py-2 font-medium text-sm ${
                    activeTab === 'experience'
                      ? 'text-blue-600 border-b-2 border-blue-600'
                      : 'text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-600'
                  }`}
                  onClick={() => setActiveTab('experience')}
                >
                  <div className="flex items-center space-x-2">
                    <Briefcase className="w-4 h-4" />
                    <span>Experience</span>
                  </div>
                </button>
                <button
                  className={`px-4 py-2 font-medium text-sm ${
                    activeTab === 'personal'
                      ? 'text-blue-600 border-b-2 border-blue-600'
                      : 'text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-600'
                  }`}
                  onClick={() => setActiveTab('personal')}
                >
                  <div className="flex items-center space-x-2">
                    <User className="w-4 h-4" />
                    <span>Personal</span>
                  </div>
                </button>
              </div>
              
              {/* Tab Content */}
              <div className="min-h-[200px]">
                {activeTab === 'education' && (
                  <Timeline items={educationData.slice(0, detailed ? undefined : 2)} />
                )}
                
                {activeTab === 'experience' && (
                  <Timeline items={experienceData.slice(0, detailed ? undefined : 2)} />
                )}
                
                {activeTab === 'personal' && (
                  <div className="space-y-4">
                    <p className="text-slate-600 dark:text-slate-400">
                      When I'm not coding, I enjoy hiking, photography, and playing the guitar. I'm also an avid reader and enjoy exploring new technologies and design trends.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {['Reading', 'Photography', 'Hiking', 'Music', 'Travel'].map((hobby) => (
                        <span key={hobby} className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-sm">
                          {hobby}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
            
            {!detailed && (
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <a href="/about" className="btn btn-outline">
                  Read More About Me
                </a>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;