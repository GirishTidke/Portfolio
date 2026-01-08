import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, Calendar, ExternalLink, Github } from 'lucide-react';
import { Project } from '../../types';

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

const ProjectModal = ({ project, onClose }: ProjectModalProps) => {
  // Close modal when Escape key is pressed
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden'; // Prevent scrolling
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto'; // Restore scrolling
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.3 }}
        className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking on content
      >
        {/* Header with image */}
        <div className="relative h-64 md:h-80 rounded-t-xl overflow-hidden">
          <img 
            src={project.image} 
            alt={project.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/40 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-6 h-6" />
          </button>
          
          {/* Project title overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-3 py-1 bg-blue-600 text-white text-xs font-medium rounded-full">
                {project.category}
              </span>
              <span className="flex items-center gap-1 text-xs text-white/90">
                <Calendar className="w-3 h-3" />
                {project.date}
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-white">{project.title}</h2>
          </div>
        </div>
        
        {/* Content */}
        <div className="p-6 md:p-8">
          <div className="flex flex-wrap gap-2 mb-6">
            {project.technologies.map((tech, i) => (
              <span 
                key={i} 
                className="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-full text-sm font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
          
          <h3 className="text-xl font-bold mb-4">Project Overview</h3>
          <p className="text-slate-600 dark:text-slate-400 mb-6">
            {project.description}
          </p>
          
          <h3 className="text-xl font-bold mb-4">Key Features</h3>
          <ul className="list-disc list-inside space-y-2 text-slate-600 dark:text-slate-400 mb-6">
            {project.features.map((feature, i) => (
              <li key={i}>{feature}</li>
            ))}
          </ul>
          
          {project.challenges && (
            <>
              <h3 className="text-xl font-bold mb-4">Challenges & Solutions</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6">
                {project.challenges}
              </p>
            </>
          )}
          
          {/* Screenshots slider or gallery would go here */}
          {project.screenshots && project.screenshots.length > 0 && (
            <div className="mb-6">
              <h3 className="text-xl font-bold mb-4">Screenshots</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {project.screenshots.map((screenshot, i) => (
                  <div key={i} className="rounded-lg overflow-hidden">
                    <img 
                      src={screenshot} 
                      alt={`${project.title} screenshot ${i+1}`} 
                      className="w-full h-auto"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <motion.a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary flex-1 justify-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ExternalLink className="w-5 h-5 mr-2" />
              View Live Demo
            </motion.a>
            
            <motion.a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline flex-1 justify-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Github className="w-5 h-5 mr-2" />
              View Source Code
            </motion.a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ProjectModal;