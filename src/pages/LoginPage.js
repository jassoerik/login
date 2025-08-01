import React from 'react';
import { motion } from 'framer-motion';
import LoginForm from '../components/LoginForm';
import BackgroundPattern from '../components/BackgroundPattern';
// import FloatingElements from '../components/FloatingElements'; // Eliminado
// import WelcomeMessage from '../components/WelcomeMessage'; // Eliminado

const LoginPage = ({ onLogin = () => {} }) => {
  return (
    <div className="min-h-screen relative overflow-hidden">
      <BackgroundPattern />
      {/* <FloatingElements /> */} {/* Eliminado */}
      
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center p-4">
        <motion.div
          className="w-full max-w-6xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          {/* <WelcomeMessage /> */} {/* Eliminado */}
          
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <LoginForm onLogin={onLogin} />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default LoginPage;