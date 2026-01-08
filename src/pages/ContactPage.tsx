import { motion } from 'framer-motion';
import Contact from '../components/Contact/Contact';

const ContactPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pt-20"
    >
      <div className="container mx-auto px-4 py-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-8 text-center">Contact Me</h1>
        <Contact detailed />
      </div>
    </motion.div>
  );
};

export default ContactPage;