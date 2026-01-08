import { motion } from 'framer-motion';
import Projects from '../components/Projects/Projects';

const ProjectsPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pt-20"
    >
      <div className="container mx-auto px-4 py-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-8 text-center">My Projects</h1>
        <Projects detailed />
      </div>
    </motion.div>
  );
};

export default ProjectsPage;