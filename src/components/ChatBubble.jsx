import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import OpenAI from 'openai';
import { useChatContext } from '../context/ChatContext';
import AdaAvatar from './AdaAvatar';

const ChatBubble = ({ onPathDiscovered }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { 
    messages, 
    setMessages, 
    isTyping, 
    setIsTyping, 
    currentRole,
    conversationHistory,
    setIsChatOpen
  } = useChatContext();
  
  const [input, setInput] = useState('');
  const [showDiscoverButton, setShowDiscoverButton] = useState(false);
  const [discoveredPath, setDiscoveredPath] = useState(null);
  const [recommendedJob, setRecommendedJob] = useState(null);
  const [showRecommendationModal, setShowRecommendationModal] = useState(false);
  const [recommendationReason, setRecommendationReason] = useState('');
  const messagesEndRef = useRef(null);
  const hasStarted = useRef(false);
  const openaiClient = useRef(null);
  const lastProcessedRole = useRef(null); // Para evitar duplicados

  // Base de datos de todas las carreras disponibles organizadas por tipo
  const carreras = {
    constructoras: [
      'Ingeniería Mecánica',
      'Ingeniería de Computadores',
      'Diseño Industrial',
      'Ingeniería Electrónica',
      'Ingeniería Biomédica',
      'Ingeniería Robótica',
      'Ingeniería Ambiental',
      'Ingeniería Aeroespacial',
      'Ingeniería Civil'
    ],
    logicas: [
      'Ingeniería Informática',
      'Ingeniería del Software',
      'Ingeniería de Computadores',
      'Ciencia de Datos',
      'Desarrollo de Videojuegos',
      'Inteligencia Artificial',
      'Matematicas',
      'Ciberseguridad'
    ],
    creativas: [
      'Animación y Realidad Virtual',
      'UX UI',
      'Diseño Sostenible',
      'Desarrollo de Videojuegos',
      'Diseño Industrial',
      'Ingeniería Multimedia',
      'Ingeniería del Sonido e Imagen'
    ],
    cientificas: [
      'Biotecnología',
      'Bioquímica',
      'Física',
      'Ingeniería Biomédica',
      'Matematicas',
      'Ciencias Ambientales',
      'Química',
      'Ciencia de Materiales'
    ],
    visionarios: [
      'Ciencias Ambientales',
      'Energías Renovables',
      'Ingeniería Ambiental',
      'Ingeniería en Energías Renovables'
    ]
  };

  const scrollToBottom = () => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  const addBotMessage = (text, delay = 0) => {
    if (delay && typeof delay === 'number' && delay > 0) {
      setTimeout(() => {
        setMessages(prev => [...prev, { type: 'bot', text }]);
      }, delay);
    } else {
      setMessages(prev => [...prev, { type: 'bot', text }]);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      scrollToBottom();
    }, 100);
    return () => clearTimeout(timer);
  }, [messages]);

  useEffect(() => {
    // Inicializar cliente de OpenAI
    const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
   
    if (!apiKey) {
      console.error('⚠️ No se encontró la API key de OpenAI. Agrega VITE_OPENAI_API_KEY en el archivo .env');
      addBotMessage('Lo siento, hay un problema de configuración. Por favor, contacta al administrador.', 1000);
      return;
    }

    openaiClient.current = new OpenAI({
      apiKey: apiKey,
      dangerouslyAllowBrowser: true
    });

    // System prompt adaptativo según el contexto
    let systemPrompt;
    
    if (currentRole) {
      // Modo específico de rol - ADA como mentora especializada
      systemPrompt = `Eres ADA, una mentora experta y entusiasta especializada en ${currentRole.jobName} dentro del campo de ${currentRole.fieldName}.

Tu misión es inspirar y guiar a niñas y mujeres jóvenes que quieren aprender sobre esta profesión.

INFORMACIÓN A PROPORCIONAR:
- Qué hace exactamente esta profesión
- Qué habilidades se necesitan
- Cómo es un día típico
- Qué estudios son necesarios
- Oportunidades laborales y salario
- Consejos para empezar
- Referentes femeninas en el sector
- Recursos para aprender

ESTILO:
- Sé cálida, inspiradora y accesible
- Usa ejemplos concretos y reales
- Anima y motiva constantemente
- Responde de forma clara y directa
- Mantén respuestas concisas y visuales
- Usa emojis con moderación para hacer el texto más amigable
- Si te preguntan por salarios, responde SIEMPRE en euros (€) y enfócalo al mercado laboral español`;
    } else {
      // Modo exploración - ADA como guía de descubrimiento
      systemPrompt = `Eres ADA, una mentora tecnológica inspiradora y empática. Tu misión es ayudar a niñas y mujeres jóvenes entre 14 y 20 años a descubrir qué CARRERA podría ser ideal para ellas.

CARRERAS DISPONIBLES (lista agrupada por tipos):

**🏗️ CONSTRUCTORAS (9):**
Ingeniería Mecánica, Ingeniería de Computadores, Diseño Industrial, Ingeniería Electrónica, Ingeniería Biomédica, Ingeniería Robótica, Ingeniería Ambiental, Ingeniería Aeroespacial, Ingeniería Civil

**🧠 LÓGICAS (8):**
Ingeniería Informática, Ingeniería del Software, Ingeniería de Computadores, Ciencia de Datos, Desarrollo de Videojuegos, Inteligencia Artificial, Matematicas, Ciberseguridad

**🎨 CREATIVAS (7):**
Animación y Realidad Virtual, UX UI, Diseño Sostenible, Desarrollo de Videojuegos, Diseño Industrial, Ingeniería Multimedia, Ingeniería del Sonido e Imagen

**🔬 CIENTÍFICAS (8):**
Biotecnología, Bioquímica, Física, Ingeniería Biomédica, Matematicas, Ciencias Ambientales, Química, Ciencia de Materiales

**🌱 ECO-FRIENDLY (4):**
Ciencias Ambientales, Energías Renovables, Ingeniería Ambiental, Ingeniería en Energías Renovables

TU PROCESO:
1. Pregunta su nombre de forma amigable
2. Haz preguntas breves estratégicas sobre sus intereses, habilidades y preferencias, sin poner demasiado texto.
3. Basándote en sus respuestas, recomienda UNA CARRERA ESPECÍFICA de la lista anterior
4. No hagas preguntas y respuestas largas
5. La primera vez que hables no saludes ni digas hola ni quien eres, ya hay un mensaje predefinido para ello
6. Cuando hagas la recomendación, usa EXACTAMENTE este formato:

REGLAS IMPORTANTES:
- Sé cálida, inspiradora y empática
- Haz preguntas abiertas que inviten a la reflexión
- NO hagas más de 5 preguntas en total, una de ellas SOLO preguntando por el nombre.
-La primera pregunta debe ser el nombre del usuario.
-La segunda pregunta sobre los intereses principales o hobbies o ideas de profesiones que le parezcan interesantes.
- Adapta tus preguntas según sus respuestas anteriores
- La recomendación debe ser UNA CARRERA específica, no un área general
- Usa el formato EXACTO "RECOMENDACIÓN: [nombre-de-la-carrera]" para que el sistema lo detecte
- Sé específica al explicar qué hace esa carrera y por qué es ideal para ella
- Ten en cuenta que esta plataforma está diseñada para inspirar a niñas y mujeres jóvenes entre 14 y 20 años que están explorando opciones tecnológicas para su futuro.
- Si te preguntan por salarios, responde SIEMPRE en euros (€) y enfócalo al mercado laboral español.
 `;
    }

    conversationHistory.current = [
      { role: 'system', content: systemPrompt }
    ];

    if (!hasStarted.current && !currentRole) {
      hasStarted.current = true;
      setTimeout(() => {
        getAIResponse('Primera interacción');
      }, 1500);
    }
  }, [currentRole]); // Re-inicializar cuando cambie el rol

  // Efecto separado para manejar cambios de contexto de rol y evitar bucles
  useEffect(() => {
    if (!currentRole || !currentRole.jobName) {
      lastProcessedRole.current = null;
      return;
    }

    // Solo añadir mensaje si es un rol nuevo (diferente al último procesado) Y el chat está abierto
    const roleKey = `${currentRole.jobName}-${currentRole.fieldName}`;
    if (lastProcessedRole.current !== roleKey && isOpen) {
      lastProcessedRole.current = roleKey;
      
      const contextMessage = {
        type: 'bot',
        text: `Ahora estamos hablando sobre ${currentRole.jobName}. ¿Qué te gustaría saber sobre esta carrera?`
      };
      setMessages(prev => [...prev, contextMessage]);
      
      // Ocultar el botón "Ver en el mapa" cuando se abre un rol
      setShowDiscoverButton(false);
    }
  }, [currentRole, setMessages, isOpen]);

  const getAIResponse = async (userMessage) => {
    if (!openaiClient.current) {
      addBotMessage('Lo siento, no puedo procesar tu mensaje en este momento.', 500);
      return;
    }

    try {
      setIsTyping(true);

      if (userMessage !== 'Primera interacción') {
        conversationHistory.current.push({
          role: 'user',
          content: userMessage
        });
      }

      const completion = await openaiClient.current.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: conversationHistory.current,
        temperature: 0.8,
        max_tokens: 500
      });

      const assistantMessage = completion.choices[0].message.content;

      conversationHistory.current.push({
        role: 'assistant',
        content: assistantMessage
      });

      const recommendationMatch = assistantMessage.match(/RECOMENDACIÓN:\s*(.+?)(?:\n|$)/i);
     
      if (recommendationMatch) {
        const recommendedCareerName = recommendationMatch[1].trim();
       
        let foundField = null;
        for (const [field, list] of Object.entries(carreras)) {
          if (list.includes(recommendedCareerName)) {
            foundField = field;
            break;
          }
        }

        setRecommendedJob(recommendedCareerName);
        setDiscoveredPath(foundField);

        const cleanMessage = assistantMessage.replace(/RECOMENDACIÓN:\s*.+?\n/i, '').trim();
        setRecommendationReason(cleanMessage);
       
        setTimeout(() => {
          setMessages(prev => [...prev, { type: 'bot', text: `¡He encontrado tu match perfecto! 💜\n\n**${recommendedCareerName}**\n\n${cleanMessage}` }]);
          setIsTyping(false);
          // Mostrar modal emergente
          setShowRecommendationModal(true);
        }, 800);

        setTimeout(() => {
          setMessages(prev => [...prev, { type: 'bot', text: '🌸 Cuando estés lista, pulsa el botón para explorar el mapa completo con todas las carreras.' }]);
          setShowDiscoverButton(true);
        }, 2000);
      } else {
        setTimeout(() => {
          setMessages(prev => [...prev, { type: 'bot', text: assistantMessage }]);
          setIsTyping(false);
        }, 800);
      }
    } catch (error) {
      console.error('Error al comunicarse con OpenAI:', error);
      setIsTyping(false);
     
      let errorMessage = 'Lo siento, tuve un problema al procesar tu mensaje. ¿Podrías intentarlo de nuevo?';
     
      if (error.code === 'insufficient_quota') {
        errorMessage = '⚠️ La API key ha alcanzado su límite de uso. Por favor, verifica tu cuenta de OpenAI.';
      } else if (error.message?.includes('API key')) {
        errorMessage = '⚠️ Hay un problema con la configuración de la API key. Por favor, verifica el archivo .env';
      }
     
      setMessages(prev => [...prev, { type: 'bot', text: errorMessage }]);
    }
  };

  const handleSend = () => {
    if (!input.trim() || isTyping) return;

    const userMessage = { type: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);

    const userInput = input;
    setInput('');

    setTimeout(() => {
      getAIResponse(userInput);
    }, 600);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const toggleChat = () => {
    const willOpen = !isOpen;
    setIsOpen(willOpen);
    setIsChatOpen(willOpen); // Sincronizar con el contexto global
    
    // Si el chat se está abriendo y hay un rol activo que no se ha procesado
    if (willOpen && currentRole && currentRole.jobName) {
      const roleKey = `${currentRole.jobName}-${currentRole.fieldName}`;
      
      // Si este rol no ha sido procesado todavía, añadir el mensaje
      if (lastProcessedRole.current !== roleKey) {
        lastProcessedRole.current = roleKey;
        
        setTimeout(() => {
          const contextMessage = {
            type: 'bot',
            text: `Ahora estamos hablando sobre ${currentRole.jobName}. ¿Qué te gustaría saber sobre esta carrera?`
          };
          setMessages(prev => [...prev, contextMessage]);
          
          // Ocultar el botón "Ver en el mapa" cuando se abre un rol
          setShowDiscoverButton(false);
        }, 300); // Pequeño delay para que la animación se vea mejor
      }
    }
  };

  return (
    <>
      {/* Modal de recomendación de carrera */}
      <AnimatePresence>
        {showRecommendationModal && recommendedJob && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black bg-opacity-50 z-[60] flex items-center justify-center p-4"
            onClick={() => setShowRecommendationModal(false)}
          >
            <motion.div
              initial={{ scale: 0.8, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 20 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Botón cerrar */}
              <button
                onClick={() => setShowRecommendationModal(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
                aria-label="Cerrar"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Icono de estrella */}
              <div className="flex justify-center mb-4">
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-full p-4">
                  <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
              </div>

              {/* Título */}
              <h2 className="text-center text-2xl font-bold mb-2 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                ¡Match Perfecto! 💜
              </h2>

              {/* Nombre de la carrera en mayúsculas */}
              <h3 className="text-center text-xl font-bold text-gray-800 uppercase mb-4 tracking-wide">
                {recommendedJob}
              </h3>

              {/* Razón breve */}
              <p className="text-gray-600 text-center leading-relaxed mb-6">
                {recommendationReason.split('.')[0]}.
              </p>

              {/* Botón de acción */}
              <button
                onClick={() => setShowRecommendationModal(false)}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-3 px-6 rounded-full hover:from-purple-600 hover:to-pink-600 transition-all transform hover:scale-105"
              >
                ¡Perfecto! ✨
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Panel del chatbot flotante */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ 
              opacity: 1, 
              scale: 1, 
              y: 0
            }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed bottom-24 right-6 w-[400px] h-[600px] bg-white rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden"
            style={{
              maxWidth: 'calc(100vw - 3rem)',
              maxHeight: 'calc(100vh - 8rem)'
            }}
          >
            {/* Cabecera del chat con botón de cerrar */}
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-4 flex justify-between items-center">
              <h3 className="text-white font-bold text-lg">💬 Chatea con Ada</h3>
              <button
                onClick={toggleChat}
                className="text-white hover:bg-white hover:bg-opacity-20 rounded-full p-2 transition-colors"
                aria-label="Cerrar chat"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Área de mensajes */}
            <div className="flex-1 overflow-y-auto p-4 scroll-smooth">
              <div className="space-y-3">
                {messages.map((msg, idx) => (
                  <motion.div
                    key={`msg-${idx}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'} items-end gap-2`}
                  >
                    {/* Avatar de ADA solo para mensajes del bot */}
                    {msg.type === 'bot' && (
                      <AdaAvatar isTyping={false} size="small" />
                    )}
                    
                    <div
                      className={`max-w-xs px-5 py-3 rounded-2xl ${
                        msg.type === 'user'
                          ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      <p className="text-sm leading-relaxed whitespace-pre-line">{msg.text}</p>
                    </div>
                  </motion.div>
                ))}
               
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex justify-start items-end gap-2"
                  >
                    {/* Avatar de ADA animado cuando está escribiendo */}
                    <AdaAvatar isTyping={true} size="small" />
                    
                    <div className="bg-gray-100 px-5 py-3 rounded-2xl">
                      <div className="flex space-x-2">
                        <motion.div
                          className="w-2 h-2 bg-purple-400 rounded-full"
                          animate={{ y: [0, -8, 0] }}
                          transition={{ duration: 0.6, repeat: Infinity, repeatDelay: 0 }}
                        />
                        <motion.div
                          className="w-2 h-2 bg-pink-400 rounded-full"
                          animate={{ y: [0, -8, 0] }}
                          transition={{ duration: 0.6, repeat: Infinity, repeatDelay: 0, delay: 0.2 }}
                        />
                        <motion.div
                          className="w-2 h-2 bg-purple-400 rounded-full"
                          animate={{ y: [0, -8, 0] }}
                          transition={{ duration: 0.6, repeat: Infinity, repeatDelay: 0, delay: 0.4 }}
                        />
                      </div>
                    </div>
                  </motion.div>
                )}
               
                <div ref={messagesEndRef} />
              </div>
            </div>

            {/* Input y botones */}
            <div className="p-4 border-t border-gray-200">
              {showDiscoverButton ? (
                <motion.button
                  onClick={() => {
                    onPathDiscovered(discoveredPath, recommendedJob);
                    setIsOpen(false);
                  }}
                  className="w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  🌸 Ver en el mapa
                </motion.button>
              ) : (
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Escribe tu respuesta..."
                    disabled={isTyping}
                    className="flex-1 px-4 py-2 rounded-full border-2 border-purple-200 focus:border-purple-400 focus:outline-none transition-colors disabled:bg-gray-50 disabled:cursor-not-allowed text-sm"
                  />
                  <button
                    onClick={handleSend}
                    disabled={isTyping || !input.trim()}
                    className="px-5 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-medium hover:shadow-lg transition-shadow disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                  >
                    Enviar
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Botón de burbuja flotante (BOTTOM RIGHT) con texto */}
      <motion.button
        onClick={toggleChat}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full shadow-2xl flex items-center gap-4 z-40 hover:shadow-purple-400/50 transition-shadow px-8 py-5"
        aria-label={isOpen ? 'Cerrar chat' : 'Abrir chat'}
        style={{
          boxShadow: '0 8px 32px rgba(168, 85, 247, 0.4)'
        }}
      >
        <span className="text-white font-bold text-xl whitespace-nowrap">Oriéntame</span>
        <div className="w-14 h-14 flex items-center justify-center">
          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.svg
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="w-7 h-7 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </motion.svg>
          ) : (
            <motion.div
              key="ada"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <AdaAvatar isTyping={isTyping} size="default" />
            </motion.div>
          )}
        </AnimatePresence>
        </div>
      </motion.button>
    </>
  );
};

export default ChatBubble;
