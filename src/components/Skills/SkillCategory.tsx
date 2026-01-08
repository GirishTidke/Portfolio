import { motion } from 'framer-motion';
import SkillItem from './SkillItem';
import { Skill } from '../../types';

interface SkillCategoryProps {
  skills: Skill[];
}

const SkillCategory = ({ skills }: SkillCategoryProps) => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
    >
      {skills.map((skill, index) => (
        <SkillItem key={index} skill={skill} index={index} />
      ))}
    </motion.div>
  );
};

export default SkillCategory;