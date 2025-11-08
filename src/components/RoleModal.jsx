import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useChatContext } from '../context/ChatContext';
import HandsUpGame from './HandsUpGame';

const RoleModal = ({ role, onClose }) => {
  const [activeTab, setActiveTab] = useState('info');
  const { setRoleContext, clearRoleContext, isChatOpen } = useChatContext();
  
  // Cuando se abre el modal, establecer el contexto del rol
  useEffect(() => {
    if (role) {
      setRoleContext({
        jobName: role.role.name,
        fieldName: role.pathName,
        color: role.color
      });
    }
    
    // Limpiar el contexto cuando se cierre el modal
    return () => {
      clearRoleContext();
    };
  }, [role, setRoleContext, clearRoleContext]);
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      style={{
        paddingRight: isChatOpen ? '450px' : '1rem', // Más espacio para el chat y ADA
        paddingLeft: isChatOpen ? '400px' : '1rem'   // Espacio para ADA grande
      }}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0, y: 50 }}
        animate={{ 
          scale: 1, 
          opacity: 1, 
          y: 0
        }}
        exit={{ scale: 0.8, opacity: 0, y: 50 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl shadow-2xl w-full h-[90vh] overflow-hidden flex flex-col"
        style={{
          maxWidth: isChatOpen ? '800px' : '1024px' // Más estrecho cuando el chat está abierto
        }}
      >
        <div 
          className="p-6 rounded-t-3xl text-white flex-shrink-0"
          style={{ 
            background: `linear-gradient(135deg, ${role.color} 0%, ${role.color}dd 100%)` 
          }}
        >
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-3xl font-bold mb-2">{role.role.name}</h3>
              <p className="text-lg opacity-90">{role.pathName}</p>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:bg-white hover:bg-opacity-20 rounded-full p-2 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          {/* Pestañas */}
          <div className="mt-4 flex gap-2 border-b border-white border-opacity-30">
            <button
              onClick={() => setActiveTab('info')}
              className={`px-4 py-2 font-medium transition-all ${
                activeTab === 'info' 
                  ? 'border-b-2 border-white' 
                  : 'opacity-70 hover:opacity-90'
              }`}
            >
              📋 Información
            </button>
            <button
              onClick={() => setActiveTab('inspiration')}
              className={`px-4 py-2 font-medium transition-all ${
                activeTab === 'inspiration' 
                  ? 'border-b-2 border-white' 
                  : 'opacity-70 hover:opacity-90'
              }`}
            >
              ✨ Inspiración
            </button>
            <button
              onClick={() => setActiveTab('handsUp')}
              className={`px-4 py-2 font-medium transition-all ${
                activeTab === 'handsUp' 
                  ? 'border-b-2 border-white' 
                  : 'opacity-70 hover:opacity-90'
              }`}
            >
              🙌 Hands On!
            </button>
          </div>
          
          {/* Mensaje sobre ADA */}
          <div className="mt-3 text-white text-sm bg-white bg-opacity-20 rounded-lg p-3">
            💬 ¿Tienes preguntas? Usa el chat de <strong>ADA</strong> (abajo a la derecha) para hablar sobre esta carrera
          </div>
        </div>

        {/* Contenido según pestaña activa */}
        <div className="flex-1 overflow-hidden">
          {activeTab === 'info' && (
            <div className="h-full overflow-y-auto p-6 space-y-6">
              <div>
                <h4 className="text-xl font-semibold text-gray-800 mb-2">¿Qué hace?</h4>
                <p className="text-gray-600 leading-relaxed">{role.role.description}</p>
              </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-2">Empleabilidad</h4>
            <div className="flex items-center gap-2">
              <span 
                className="px-4 py-2 rounded-full text-white font-medium"
                style={{ backgroundColor: role.color }}
              >
                {role.role.employability}
              </span>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-4">Posibles Salidas Profesionales</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {(role.role.possibleOutcomes || role.role.companies || []).map((outcome, idx) => {
                // Separar título y descripción si existe el formato "título - descripción"
                const parts = outcome.split(' - ');
                const title = parts[0];
                const description = parts[1];
                
                return (
                  <div
                    key={idx}
                    className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border-l-4 hover:shadow-md transition-all"
                    style={{ borderLeftColor: role.color }}
                  >
                    {description ? (
                      <>
                        <h5 className="font-bold text-gray-800 uppercase text-sm mb-2 tracking-wide" style={{ color: role.color }}>
                          {title}
                        </h5>
                        <p className="text-gray-600 text-sm leading-relaxed">
                          {description}
                        </p>
                      </>
                    ) : (
                      <p className="font-semibold text-gray-700 text-sm">
                        {outcome}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Recursos para Aprender</h4>
            <ul className="space-y-3">
              {role.role.resources.map((resource, idx) => {
                // Extraer URL si existe en el formato "texto - url"
                const urlMatch = resource.match(/(https?:\/\/[^\s]+)/);
                const url = urlMatch ? urlMatch[1] : null;
                const text = resource.replace(/ - https?:\/\/[^\s]+/, '');
                
                // Determinar el logo basado en el contenido
                let logo = '📚';
                let useImage = false;
                let logoSrc = '';
                
                if (resource.includes('ISC2')) {
                  useImage = true;
                  logoSrc = '/src/assets/isc2.png';
                } else if (resource.includes('Cisco')) {
                  useImage = true;
                  logoSrc = '/src/assets/cisco.png';
                } else if (resource.includes('Google')) {
                  useImage = true;
                  logoSrc = '/src/assets/google.png';
                }
                
                return (
                  <li key={idx}>
                    {url ? (
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-start gap-4 p-4 bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl hover:from-pink-100 hover:to-purple-100 transition-all cursor-pointer group border border-purple-100 hover:border-purple-300 shadow-sm hover:shadow-md"
                      >
                        <div className="w-10 h-10 flex items-center justify-center flex-shrink-0 bg-white rounded-lg shadow-sm p-2">
                          {useImage ? (
                            <img 
                              src={logoSrc} 
                              alt="Logo" 
                              className="w-full h-full object-contain"
                              onError={(e) => {
                                e.target.style.display = 'none';
                                e.target.parentElement.innerHTML = '<span class="text-xl">📚</span>';
                              }}
                            />
                          ) : (
                            <span className="text-xl">{logo}</span>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <span className="text-gray-800 font-medium group-hover:text-purple-700 transition-colors leading-relaxed">
                            {text}
                          </span>
                          <div className="flex items-center gap-1 mt-2 text-purple-600 text-xs font-semibold">
                            <span>Ir al curso</span>
                            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                          </div>
                        </div>
                      </a>
                    ) : (
                      <div className="flex items-start gap-4 p-4 bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl border border-purple-100">
                        <div className="w-10 h-10 flex items-center justify-center flex-shrink-0 bg-white rounded-lg shadow-sm p-2">
                          {useImage ? (
                            <img 
                              src={logoSrc} 
                              alt="Logo" 
                              className="w-full h-full object-contain"
                              onError={(e) => {
                                e.target.style.display = 'none';
                                e.target.parentElement.innerHTML = '<span class="text-xl">📚</span>';
                              }}
                            />
                          ) : (
                            <span className="text-xl">{logo}</span>
                          )}
                        </div>
                        <span className="text-gray-800 font-medium">{resource}</span>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
            </div>
          )}
          
          {activeTab === 'inspiration' && (
            <div className="h-full overflow-y-auto p-6">
              <div className="mb-6 text-center">
                <h4 className="text-2xl font-bold text-gray-800 mb-2">Referentes del Sector</h4>
                <p className="text-gray-600">Conoce a las mujeres que están liderando en {role.role.name}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {role.role.mentors.map((mentor, idx) => {
                  // Si mentor es string (formato antiguo), mostrar como antes
                  if (typeof mentor === 'string') {
                    return (
                      <div
                        key={idx}
                        className="flex items-center gap-3 p-3 bg-purple-50 rounded-xl"
                      >
                        <div 
                          className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0"
                          style={{ backgroundColor: role.color }}
                        >
                          {mentor[0]}
                        </div>
                        <p className="text-gray-700 font-medium">{mentor}</p>
                      </div>
                    );
                  }
                  
                  // Nuevo formato con foto y descripción
                  return (
                    <div
                      key={idx}
                      className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-start gap-4">
                        <img
                          src={`/src/assets/mentors/${mentor.image}`}
                          alt={mentor.name}
                          className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-lg flex-shrink-0"
                          onError={(e) => {
                            // Fallback si la imagen no carga
                            e.target.style.display = 'none';
                            e.target.nextSibling.style.display = 'flex';
                          }}
                        />
                        <div 
                          className="w-20 h-20 rounded-full hidden items-center justify-center text-white font-bold text-2xl flex-shrink-0 border-4 border-white shadow-lg"
                          style={{ backgroundColor: role.color }}
                        >
                          {mentor.name[0]}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h5 className="font-bold text-gray-800 text-base mb-1">{mentor.name}</h5>
                          <p className="text-xs text-purple-600 font-medium mb-2">📍 {mentor.country}</p>
                          <p className="text-sm text-gray-600 leading-relaxed">{mentor.description}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Sección de Contenido */}
              <div className="mt-8">
                <div className="mb-4 text-center">
                  <h4 className="text-2xl font-bold text-gray-800 mb-2">Contenido Inspirador</h4>
                  <p className="text-gray-600">Videos y recursos que te motivarán</p>
                </div>
                
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 shadow-sm mb-6">
                  <div className="aspect-video rounded-xl overflow-hidden shadow-lg">
                    <iframe
                      width="100%"
                      height="100%"
                      src="https://www.youtube.com/embed/jecEzjahRTQ"
                      title="Video inspiracional"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                    ></iframe>
                  </div>
                </div>

                {/* Creadoras de Contenido */}
                <div className="mb-4">
                  <h5 className="text-lg font-bold text-gray-800 mb-3">🎥 Creadoras de Contenido en Ciberseguridad</h5>
                  <div className="space-y-3">
                    <div className="bg-white rounded-xl p-4 border-l-4 border-purple-500 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                          SO
                        </div>
                        <div className="flex-1">
                          <h6 className="font-bold text-gray-800 mb-1">Selva Orejón</h6>
                          <p className="text-sm text-gray-600">Experta española en ciberseguridad y reputación digital.</p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white rounded-xl p-4 border-l-4 border-pink-500 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-pink-500 to-purple-500 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                          👑
                        </div>
                        <div className="flex-1">
                          <h6 className="font-bold text-gray-800 mb-1">Venicia (Cyber Queen)</h6>
                          <p className="text-sm text-gray-600">Fundadora del canal "Cyber Queen", habla de seguridad en la nube, carrera en ciber y certificaciones.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'handsUp' && (
            <HandsUpGame />
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default RoleModal;
