import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Search, Star, Clock, Users, TrendingUp } from 'lucide-react';

const DashboardPage = ({ user = { email: 'usuario@ejemplo.com' } }) => {
  const recentDocs = [
    { id: 1, title: "Guía de API REST", category: "API", lastModified: "Hace 2 horas" },
    { id: 2, title: "Manual de Usuario", category: "Documentación", lastModified: "Ayer" },
    { id: 3, title: "Arquitectura del Sistema", category: "Técnico", lastModified: "Hace 3 días" },
    { id: 4, title: "Políticas de Seguridad", category: "Seguridad", lastModified: "Hace 1 semana" }
  ];

  const stats = [
    { icon: FileText, label: "Documentos", value: "1,234", color: "from-blue-500 to-blue-600" },
    { icon: Users, label: "Colaboradores", value: "56", color: "from-green-500 to-green-600" },
    { icon: Star, label: "Favoritos", value: "89", color: "from-yellow-500 to-yellow-600" },
    { icon: TrendingUp, label: "Vistas", value: "12.5k", color: "from-purple-500 to-purple-600" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              ¡Bienvenido de vuelta! 👋
            </h1>
            <p className="text-gray-600">
              Conectado como: {user.email}
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm font-medium">{stat.label}</p>
                    <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-xl bg-gradient-to-r ${stat.color}`}>
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Search Bar */}
          <motion.div
            className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Buscar documentación..."
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
              />
            </div>
          </motion.div>

          {/* Recent Documents */}
          <motion.div
            className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Documentos Recientes</h2>
              <button className="text-blue-600 hover:text-blue-800 font-medium">
                Ver todos
              </button>
            </div>

            <div className="space-y-4">
              {recentDocs.map((doc, index) => (
                <motion.div
                  key={doc.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-200 cursor-pointer"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 + 0.7 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <FileText className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{doc.title}</h3>
                      <p className="text-gray-500 text-sm">{doc.category}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-gray-500 text-sm">
                    <Clock className="w-4 h-4" />
                    {doc.lastModified}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default DashboardPage;