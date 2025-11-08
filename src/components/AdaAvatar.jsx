import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import adaCerrada from '../assets/ada/cerrada.png';
import adaAbierta from '../assets/ada/abierta.png';

const AdaAvatar = ({ isTyping, size = 'default' }) => {
  const [adaImage, setAdaImage] = useState(adaCerrada);

  // Animación de ADA hablando (alternando imágenes cuando isTyping es true)
  useEffect(() => {
    let intervalId;
    
    if (isTyping) {
      // Cuando ADA está escribiendo, alternar entre cerrada y abierta cada 300ms
      intervalId = setInterval(() => {
        setAdaImage(prev => prev === adaCerrada ? adaAbierta : adaCerrada);
      }, 300);
    } else {
      // Cuando termina de escribir, volver a cerrada
      setAdaImage(adaCerrada);
    }

    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [isTyping]);

  // Determinar tamaños según la prop size
  const sizeClasses = {
    small: 'w-8 h-8',
    default: 'w-12 h-12',
    large: 'w-80 h-80'
  };

  return (
    <motion.img
      src={adaImage}
      alt="ADA"
      className={`${sizeClasses[size]} rounded-full border-2 border-purple-300 shadow-lg`}
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.3 }}
    />
  );
};

export default AdaAvatar;
