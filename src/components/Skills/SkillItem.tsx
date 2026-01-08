import { motion } from 'framer-motion';
import { Skill } from '../../types';

interface SkillItemProps {
  skill: Skill;
  index: number;
}

const SkillItem = ({ skill, index }: SkillItemProps) => {
  // Staggered animation for each skill item
  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <motion.div
      variants={item}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      className="p-6 bg-white dark:bg-slate-700 rounded-xl shadow-md hover:shadow-lg transition-all"
    >
      <div className="flex flex-col items-center text-center">
        <div className="w-16 h-16 flex items-center justify-center bg-blue-100 dark:bg-slate-600 rounded-full mb-4">
          {skill.icon && <skill.icon className="w-8 h-8 text-blue-600 dark:text-blue-400" />}
        </div>
        
        <h3 className="text-lg font-bold mb-2">{skill.name}</h3>
        
        <div className="w-full h-2 bg-slate-200 dark:bg-slate-600 rounded-full overflow-hidden mb-2">
          <motion.div 
            className="h-full bg-blue-600"
            style={{ width: `${skill.level}%` }}
            initial={{ width: 0 }}
            whileInView={{ width: `${skill.level}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: index * 0.1 }}
          />
        </div>
        
        <p className="text-sm text-slate-500 dark:text-slate-400">{skill.description}</p>
      </div>
    </motion.div>
  );
};

export default SkillItem;