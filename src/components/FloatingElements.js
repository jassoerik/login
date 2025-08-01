import React from 'react';
import { motion } from 'framer-motion';
import { FileText, BookOpen, Code, Database, Settings, Zap } from 'lucide-react';

const FloatingElements = () => {
  const icons = [
    { Icon: FileText, delay: 0, x: '10%', y: '20%' },
    { Icon: BookOpen, delay: 0.5, x: '80%', y: '15%' },
    { Icon: Code, delay: 1, x: '15%', y: '70%' },
    { Icon: Database, delay: 1.5, x: '85%', y: '75%' },
    { Icon: Settings, delay: 2, x: '5%', y: '45%' },
    { Icon: Zap, delay: 2.5, x: '90%', y: '45%' }
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {icons.map(({ Icon, delay, x, y }, index) => (
        <motion.div
          key={index}
          className="absolute"
          style={{ left: x, top: y }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: [0, 0.6, 0.3, 0.8, 0.2],
            scale: [0, 1, 0.8, 1.2, 0.9],
            rotate: [0, 180, 360]
          }}
          transition={{
            duration: 8,
            delay,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut"
          }}
        >
          <div className="p-3 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20">
            <Icon className="w-6 h-6 text-white/70" />
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingElements;