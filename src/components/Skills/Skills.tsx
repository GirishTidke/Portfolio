import { useState } from 'react';
import { motion } from 'framer-motion';
import { Code, Palette, Database, Server, Monitor, BookOpen } from 'lucide-react';
import { skillsData } from '../../constants/skillsData';
import SkillCategory from './SkillCategory';

const categories = [
  { id: 'frontend', name: 'Frontend', icon: <Monitor /> },
  { id: 'backend', name: 'Backend', icon: <Server /> },
  { id: 'design', name: 'Design', icon: <Palette /> },
  { id: 'languages', name: 'Languages', icon: <Code /> },
  { id: 'databases', name: 'Databases', icon: <Database /> },
  { id: 'tools', name: 'Tools', icon: <BookOpen /> },
];

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('frontend');

  return (
    <section id="skills" className="section bg-slate-50 dark:bg-slate-800">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">My Skills</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            I've worked with a variety of technologies in the web development world.
            Here are some of my technical skills and expertise.
          </p>
        </motion.div>

        {/* Category Selector */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === category.id
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-slate-600'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-lg">{category.icon}</span>
              <span>{category.name}</span>
            </motion.button>
          ))}
        </div>

        {/* Skills Grid */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
        >
          <SkillCategory skills={skillsData[activeCategory]} />
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;