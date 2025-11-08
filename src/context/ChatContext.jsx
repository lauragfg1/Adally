import { createContext, useContext, useState, useRef } from 'react';

const ChatContext = createContext();

export const useChatContext = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChatContext must be used within a ChatProvider');
  }
  return context;
};

export const ChatProvider = ({ children }) => {
  const [messages, setMessages] = useState([
    { 
      type: 'bot', 
      text: '¡Hola! 💜 Soy ADA, tu mentora digital. Puedo ayudarte a descubrir carreras tecnológicas, responder tus dudas y guiarte en tu camino. ¿En qué puedo ayudarte hoy?' 
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [currentRole, setCurrentRole] = useState(null); // { jobName, fieldName, color }
  const [isChatOpen, setIsChatOpen] = useState(false); // Estado del chat
  const conversationHistory = useRef([]);

  // Función para cambiar el contexto del rol actual
  const setRoleContext = (roleInfo) => {
    setCurrentRole(roleInfo);
  };

  // Función para limpiar el contexto del rol
  const clearRoleContext = () => {
    setCurrentRole(null);
  };

  const value = {
    messages,
    setMessages,
    isTyping,
    setIsTyping,
    currentRole,
    setRoleContext,
    clearRoleContext,
    conversationHistory,
    isChatOpen,
    setIsChatOpen
  };

  return (
    <ChatContext.Provider value={value}>
      {children}
    </ChatContext.Provider>
  );
};
