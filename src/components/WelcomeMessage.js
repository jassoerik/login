import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Users, Shield, Rocket } from 'lucide-react';

const WelcomeMessage = () => {
  const features = [
    {
      icon: BookOpen,
      title: "Documentación Completa",
      description: "Accede a toda la información que necesitas"
    },
    {
      icon: Users,
      title: "Colaboración",
      description: "Trabaja en equipo de manera eficiente"
    },
    {
      icon: Shield,
      title: "Seguro",
      description: "Tus datos están protegidos"
    },
    {
      icon: Rocket,
      title: "Rápido",
      description: "Encuentra lo que buscas al instante"
    }
  ];

  return (
    <motion.div
      className="text-center text-white mb-12"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <motion.h1
        className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        DocSystem
      </motion.h1>
      
      <motion.p
        className="text-xl md:text-2xl mb-8 text-blue-100"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        Tu centro de documentación inteligente
      </motion.p>

      <motion.div
        className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        {features.map((feature, index) => (
          <motion.div
            key={index}
            className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20"
            whileHover={{ scale: 1.05, y: -5 }}
            transition={{ duration: 0.3 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ transitionDelay: `${index * 0.1 + 0.7}s` }}
          >
            <feature.icon className="w-8 h-8 text-white mx-auto mb-3" />
            <h3 className="font-semibold text-white mb-2">{feature.title}</h3>
            <p className="text-blue-100 text-sm">{feature.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default WelcomeMessage;