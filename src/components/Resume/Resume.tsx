import { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, GraduationCap, Briefcase, Award, FileText } from 'lucide-react';
import { educationData, experienceData } from '../../constants/resumeData';

const Resume = () => {
  const [activeTab, setActiveTab] = useState('experience');

  return (
    <section id="resume" className="section">
      <div className="container">
        {/* Resume header with download button */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">My Resume</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl">
              A summary of my education, work experience, skills, and achievements.
            </p>
          </div>
          
          <motion.a
            href="src/components/Resume/TCSResume.pdf"

            download
            className="btn btn-primary flex items-center gap-2 mt-4 md:mt-0"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Download className="w-5 h-5" />
            Download Resume
          </motion.a>
        </div>
        
        {/* Resume tabs */}
        <div className="mb-8">
          <div className="flex flex-wrap border-b border-slate-200 dark:border-slate-700">
            <button
              className={`px-6 py-3 font-medium text-sm flex items-center gap-2 ${
                activeTab === 'experience'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-600'
              }`}
              onClick={() => setActiveTab('experience')}
            >
              <Briefcase className="w-4 h-4" />
              <span>Experience</span>
            </button>
            <button
              className={`px-6 py-3 font-medium text-sm flex items-center gap-2 ${
                activeTab === 'education'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-600'
              }`}
              onClick={() => setActiveTab('education')}
            >
              <GraduationCap className="w-4 h-4" />
              <span>Education</span>
            </button>
            <button
              className={`px-6 py-3 font-medium text-sm flex items-center gap-2 ${
                activeTab === 'certificates'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-600'
              }`}
              onClick={() => setActiveTab('certificates')}
            >
              <Award className="w-4 h-4" />
              <span>Certificates</span>
            </button>
          </div>
        </div>
        
        {/* Tab content */}
        <div className="py-4">
          {activeTab === 'experience' && (
            <div className="space-y-8">
              {experienceData.map((item, index) => (
                <ResumeItem
                  key={index}
                  item={item}
                  index={index}
                  icon={<Briefcase className="w-6 h-6 text-blue-600" />}
                />
              ))}
            </div>
          )}
          
          {activeTab === 'education' && (
            <div className="space-y-8">
              {educationData.map((item, index) => (
                <ResumeItem
                  key={index}
                  item={item}
                  index={index}
                  icon={<GraduationCap className="w-6 h-6 text-blue-600" />}
                />
              ))}
            </div>
          )}
          
          {activeTab === 'certificates' && (
            <div className="space-y-8">
              {[
                {
                  title: "React Advanced Certification",
                  location: "Meta",
                  date: "2023",
                  description: "Advanced certification in React development, covering performance optimization, state management, and advanced patterns."
                },
                {
                  title: "AWS Certified Developer",
                  location: "Amazon Web Services",
                  date: "2022",
                  description: "Certification for developing and maintaining applications on the AWS platform."
                },
                {
                  title: "UI/UX Design Professional",
                  location: "Google",
                  date: "2021",
                  description: "Comprehensive certification in user interface and experience design principles and methodologies."
                }
              ].map((item, index) => (
                <ResumeItem
                  key={index}
                  item={item}
                  index={index}
                  icon={<FileText className="w-6 h-6 text-blue-600" />}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

interface ResumeItemProps {
  item: {
    title: string;
    location: string;
    date: string;
    description: string;
    achievements?: string[];
  };
  index: number;
  icon: React.ReactNode;
}

const ResumeItem = ({ item, index, icon }: ResumeItemProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="flex"
    >
      {/* Left side with icon */}
      <div className="mr-4">
        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 dark:bg-slate-800">
          {icon}
        </div>
        <div className="w-px h-full bg-blue-200 dark:bg-slate-700 mx-auto mt-4"></div>
      </div>
      
      {/* Right side with content */}
      <div className="flex-1">
        <div className="p-6 bg-white dark:bg-slate-800 rounded-lg shadow-md hover:shadow-lg transition-shadow">
          <div className="flex flex-wrap justify-between items-start mb-2">
            <h3 className="text-xl font-bold">{item.title}</h3>
            <span className="px-3 py-1 bg-blue-100 dark:bg-slate-700 text-blue-800 dark:text-blue-300 rounded-full text-sm font-medium">
              {item.date}
            </span>
          </div>
          
          <p className="text-slate-600 dark:text-slate-400 mb-4">
            {item.location}
          </p>
          
          <p className="text-slate-600 dark:text-slate-400 mb-4">
            {item.description}
          </p>
          
          {item.achievements && (
            <div>
              <h4 className="font-semibold mb-2">Key Achievements:</h4>
              <ul className="list-disc list-inside space-y-1 text-slate-600 dark:text-slate-400">
                {item.achievements.map((achievement, i) => (
                  <li key={i}>{achievement}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default Resume;