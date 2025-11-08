import { useState } from 'react';
import GraphCanvas from './components/GraphCanvas';
import ChatBubble from './components/ChatBubble';
import AdaAvatar from './components/AdaAvatar';
import { ChatProvider, useChatContext } from './context/ChatContext';
import { AnimatePresence, motion } from 'framer-motion';
import './App.css';

function AppContent() {
  const [discoveredPath, setDiscoveredPath] = useState(null);
  const [recommendedJob, setRecommendedJob] = useState(null);
  const { isChatOpen, isTyping } = useChatContext();

  const handlePathDiscovered = (path, jobName) => {
    setDiscoveredPath(path);
    setRecommendedJob(jobName);
  };

  return (
    <div className="min-h-screen relative">
      {/* ADA Avatar grande a la izquierda cuando el chat está abierto */}
      <AnimatePresence>
        {isChatOpen && (
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3 }}
            className="fixed left-8 top-1/3 -translate-y-1/2 z-40 p-4 rounded-full bg-purple-500 shadow-lg shadow-purple-300/50"
          >
            <AdaAvatar isTyping={isTyping} size="large" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Página principal: Mapa de carreras universitarias */}
      <GraphCanvas 
        highlightedPath={discoveredPath} 
        recommendedJob={recommendedJob}
      />

      {/* Burbuja flotante del chatbot - ADA mentora digital, siempre visible */}
      <ChatBubble onPathDiscovered={handlePathDiscovered} />
    </div>
  );
}

function App() {
  return (
    <ChatProvider>
      <AppContent />
    </ChatProvider>
  );
}

export default App;
