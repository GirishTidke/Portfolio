import { motion } from 'framer-motion';
import { TimelineItem as TimelineItemType } from '../../types';

interface TimelineProps {
  items: TimelineItemType[];
}

const Timeline = ({ items }: TimelineProps) => {
  return (
    <div className="relative">
      {/* Timeline center line */}
      <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-px bg-blue-200 dark:bg-slate-700"></div>
      
      {/* Timeline items */}
      <div className="space-y-8">
        {items.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={`relative flex flex-col md:flex-row ${
              index % 2 === 0 ? 'md:flex-row-reverse' : ''
            }`}
          >
            {/* Timeline dot */}
            <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 rounded-full bg-blue-600 border-4 border-white dark:border-slate-900 z-10"></div>
            
            {/* Content */}
            <div className={`w-full md:w-1/2 ${
              index % 2 === 0 ? 'md:pl-8' : 'md:pr-8'
            }`}>
              <div className="p-4 bg-white dark:bg-slate-800 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                <span className="text-sm font-medium text-blue-600">{item.date}</span>
                <h4 className="text-lg font-bold mt-1">{item.title}</h4>
                <p className="text-slate-600 dark:text-slate-400 mt-1">{item.location}</p>
                <p className="text-slate-600 dark:text-slate-400 mt-2">{item.description}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Timeline;