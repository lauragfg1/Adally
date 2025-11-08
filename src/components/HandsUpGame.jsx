import { useState, useEffect } from 'react';

const HandsUpGame = () => {
  const [currentLevel, setCurrentLevel] = useState(1);
  const [unlockedLevels, setUnlockedLevels] = useState(1);
  const [level1Complete, setLevel1Complete] = useState(false);
  const [level2Complete, setLevel2Complete] = useState(false);

  const openLevel = (n) => {
    if (n <= unlockedLevels) {
      setCurrentLevel(n);
    }
  };

  const completeLevel = (n) => {
    if (n === 1 && !level1Complete) return;
    if (n === 2 && !level2Complete) return;
    
    if (n === unlockedLevels && n < 3) {
      setUnlockedLevels(n + 1);
      alert(`Nivel ${n} completado. Se ha desbloqueado el Nivel ${n + 1}`);
    } else if (n === 3) {
      setCurrentLevel(4); // Pantalla final
    }
  };

  return (
    <div className="h-full overflow-y-auto p-6" style={{ backgroundColor: '#f8e9f0', minHeight: '100%' }}>
      <style>{`
        .hands-up-game {
          color: #4a3c4c;
          font-family: "Segoe UI", sans-serif;
        }
        .hands-up-tabs {
          display: flex;
          gap: 10px;
          margin-bottom: 20px;
          justify-content: center;
        }
        .hands-up-btn {
          border: none;
          padding: 10px 20px;
          border-radius: 10px;
          cursor: pointer;
          background-color: #d7b0f5;
          color: white;
          font-weight: 600;
          transition: 0.3s;
        }
        .hands-up-btn:hover:not(:disabled) {
          background-color: #f3c4d3;
          color: #4a3c4c;
        }
        .hands-up-btn:disabled {
          background-color: #cdbed4;
          cursor: not-allowed;
        }
        .hands-up-content {
          background: white;
          border-radius: 12px;
          box-shadow: 0 0 10px rgba(0,0,0,0.1);
          padding: 20px;
        }
        .complete-btn {
          margin-top: 20px;
          background-color: #f3c4d3;
          color: #4a3c4c;
          border: none;
          padding: 10px 20px;
          border-radius: 10px;
          cursor: pointer;
          font-weight: 600;
        }
        .complete-btn:disabled {
          background-color: #cdbed4;
          cursor: not-allowed;
        }
        
        /* Caesar Cipher Styles */
        .caesar-container {
          margin-top: 12px;
          padding: 20px;
          border: 2px solid #d7b0f5;
          border-radius: 12px;
          background: linear-gradient(180deg, #fff6fb, #fff0f7);
        }
        .caesar-game-section {
          background: linear-gradient(90deg, rgba(215,176,245,0.12), rgba(246,203,224,0.12));
          border-radius: 10px;
          padding: 15px;
          margin-top: 20px;
          border: 1px solid rgba(180,140,200,0.18);
        }
        .caesar-challenge {
          text-align: center;
          padding: 15px;
          background: white;
          border-radius: 8px;
          margin: 10px 0;
        }
        .caesar-challenge-word {
          font-size: 24px;
          font-weight: 700;
          font-family: 'Courier New', monospace;
          color: #d7b0f5;
          margin: 10px 0;
          letter-spacing: 3px;
        }
        .caesar-answer-input {
          padding: 10px;
          border-radius: 8px;
          border: 2px solid #d7b0f5;
          font-size: 16px;
          width: 200px;
          text-align: center;
          font-family: 'Courier New', monospace;
        }
        .caesar-check-btn {
          background: #d7b0f5;
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 10px;
          cursor: pointer;
          font-weight: 600;
          margin-left: 10px;
        }
        .caesar-info {
          background: white;
          padding: 12px;
          border-radius: 8px;
          margin-top: 15px;
          font-size: 13px;
          color: #4a3c4c;
        }
        
        /* Phishing Styles */
        .phishing-container {
          margin-top: 12px;
          padding: 20px;
          border: 2px solid #d7b0f5;
          border-radius: 12px;
          background: linear-gradient(180deg, #fff6fb, #fff0f7);
        }
        .email-card {
          background: white;
          border: 2px solid #d7b0f5;
          border-radius: 10px;
          padding: 20px;
          margin: 15px 0;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }
        .email-header {
          border-bottom: 2px solid #f3c4d3;
          padding-bottom: 10px;
          margin-bottom: 15px;
        }
        .email-from {
          font-weight: 600;
          color: #4a3c4c;
          margin: 5px 0;
        }
        .email-subject {
          font-size: 18px;
          font-weight: 700;
          color: #d7b0f5;
          margin: 5px 0;
        }
        .email-body {
          line-height: 1.6;
          margin: 15px 0;
        }
        .email-link {
          color: #6b8bd7;
          text-decoration: underline;
          word-break: break-all;
        }
        .phishing-buttons {
          display: flex;
          gap: 10px;
          margin-top: 20px;
          justify-content: center;
        }
        .phishing-btn {
          padding: 12px 24px;
          border: none;
          border-radius: 10px;
          font-weight: 600;
          cursor: pointer;
          transition: 0.3s;
        }
        .btn-legit {
          background: #a6e6a1;
          color: #4a3c4c;
        }
        .btn-phishing {
          background: #ff9999;
          color: white;
        }
        .phishing-feedback {
          margin-top: 15px;
          padding: 15px;
          border-radius: 8px;
          font-weight: 600;
          text-align: center;
        }
        .feedback-correct {
          background: #a6e6a1;
          color: #4a3c4c;
        }
        .feedback-wrong {
          background: #ff9999;
          color: white;
        }
        .phishing-score {
          text-align: center;
          font-size: 18px;
          font-weight: 600;
          margin: 15px 0;
          color: #4a3c4c;
        }
        .phishing-tips {
          background: linear-gradient(90deg, rgba(215,176,245,0.12), rgba(246,203,224,0.12));
          border-radius: 8px;
          padding: 12px;
          margin-top: 15px;
          border: 1px solid rgba(180,140,200,0.18);
          font-size: 13px;
        }
        
        /* Wordle Styles */
        .wordle-container {
          margin-top: 12px;
          padding: 20px;
          border: 2px solid #d7b0f5;
          border-radius: 12px;
          background: linear-gradient(180deg, #fff6fb, #fff0f7);
        }
        .wordle-hint {
          background: linear-gradient(90deg, rgba(215,176,245,0.12), rgba(246,203,224,0.12));
          border-radius: 8px;
          padding: 12px;
          font-size: 13px;
          color: #4a3c4c;
          border: 1px solid rgba(180,140,200,0.18);
          margin-bottom: 16px;
        }
        .wordle-grid {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-top: 10px;
          align-items: center;
        }
        .wordle-row {
          display: flex;
          gap: 6px;
          justify-content: center;
        }
        .wordle-tile {
          width: 38px;
          height: 38px;
          border-radius: 6px;
          background: #e1d7e6;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 16px;
          color: #4a3c4c;
          box-shadow: inset 0 -2px 0 rgba(0,0,0,0.03);
        }
        .wordle-controls {
          display: flex;
          gap: 8px;
          align-items: center;
          margin-top: 16px;
          justify-content: center;
          flex-wrap: wrap;
        }
        .wordle-input {
          padding: 8px 12px;
          border-radius: 10px;
          border: 1px solid rgba(120,85,125,0.12);
          font-size: 14px;
          width: 200px;
        }
        .wordle-btn {
          background: #d7b0f5;
          color: #fff;
          border: none;
          padding: 8px 14px;
          border-radius: 10px;
          cursor: pointer;
          font-size: 14px;
        }
        .wordle-btn.secondary {
          background: #f3c4d3;
          color: #4a3c4c;
        }
        .wordle-status {
          margin-top: 12px;
          font-weight: 600;
          color: #4a3c4c;
          text-align: center;
        }
        .wordle-legend {
          color: #4a3c4c;
          font-size: 12px;
          margin-top: 10px;
          text-align: center;
          opacity: 0.7;
        }
      `}</style>

      <div className="hands-up-game">
        <h1 style={{ textAlign: 'center', marginBottom: '10px', color: '#4a3c4c' }}>
          Juego de Ciberseguridad
        </h1>
        
        <div className="hands-up-tabs">
          <button className="hands-up-btn" onClick={() => openLevel(1)}>
            Nivel 1
          </button>
          <button 
            className="hands-up-btn" 
            onClick={() => openLevel(2)}
            disabled={unlockedLevels < 2}
          >
            Nivel 2
          </button>
          <button 
            className="hands-up-btn" 
            onClick={() => openLevel(3)}
            disabled={unlockedLevels < 3}
          >
            Nivel 3
          </button>
        </div>

        <div className="hands-up-content">
          {currentLevel === 1 && (
            <CaesarLevel 
              onComplete={() => {
                setLevel1Complete(true);
              }}
              isComplete={level1Complete}
              onLevelComplete={() => completeLevel(1)}
            />
          )}
          
          {currentLevel === 2 && (
            <PhishingLevel 
              onComplete={() => {
                setLevel2Complete(true);
              }}
              isComplete={level2Complete}
              onLevelComplete={() => completeLevel(2)}
            />
          )}
          
          {currentLevel === 3 && (
            <WordleLevel onLevelComplete={() => completeLevel(3)} />
          )}
          
          {currentLevel === 4 && (
            <FinalScreen />
          )}
          
          {currentLevel === 0 && (
            <>
              <h2>Selecciona un nivel para comenzar</h2>
              <p>Los niveles se desbloquearán uno a uno a medida que avances.</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

const CaesarLevel = ({ onComplete, isComplete, onLevelComplete }) => {
  const words = ['SEGURIDAD', 'CIFRADO', 'CLAVE', 'MENSAJE', 'DATOS', 'PROTEGER', 'CODIGO', 'SECRETO', 'HACKER', 'ALGORITMO'];
  const [currentWord, setCurrentWord] = useState('');
  const [currentShift, setCurrentShift] = useState(0);
  const [encryptedWord, setEncryptedWord] = useState('');
  const [userAnswer, setUserAnswer] = useState('');
  const [feedback, setFeedback] = useState('');
  const [answeredCorrectly, setAnsweredCorrectly] = useState(false);

  const caesarCipher = (text, shift) => {
    return text.split('').map(char => {
      if (char.match(/[A-Z]/)) {
        return String.fromCharCode(((char.charCodeAt(0) - 65 + shift + 26) % 26) + 65);
      } else if (char.match(/[a-z]/)) {
        return String.fromCharCode(((char.charCodeAt(0) - 97 + shift + 26) % 26) + 97);
      }
      return char;
    }).join('');
  };

  useEffect(() => {
    const word = words[Math.floor(Math.random() * words.length)];
    const shift = Math.floor(Math.random() * 5) + 1;
    setCurrentWord(word);
    setCurrentShift(shift);
    setEncryptedWord(caesarCipher(word, shift));
  }, []);

  const checkAnswer = () => {
    if (userAnswer.toUpperCase().trim() === currentWord) {
      setFeedback('¡Correcto! ✓');
      setAnsweredCorrectly(true);
      onComplete();
    } else {
      setFeedback('Incorrecto. Intenta de nuevo ✗');
    }
  };

  return (
    <>
      <h2>Nivel 1 - Cifrado César</h2>
      <p>Aprende sobre criptografía básica cifrando y descifrando mensajes con el cifrado César.</p>
      <div className="caesar-container">
        <div className="caesar-game-section">
          <div className="caesar-challenge">
            <div style={{ fontWeight: 600, marginBottom: '10px' }}>Desafío: Descifra la palabra</div>
            <div className="caesar-challenge-word">{encryptedWord}</div>
            <div style={{ margin: '10px 0' }}>
              <span style={{ color: '#4a3c4c' }}>Desplazamiento: </span>
              <strong style={{ color: '#d7b0f5', fontSize: '20px' }}>{currentShift}</strong>
            </div>
            <div style={{ marginTop: '15px' }}>
              <input
                type="text"
                className="caesar-answer-input"
                placeholder="Tu respuesta"
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && checkAnswer()}
                disabled={answeredCorrectly}
              />
              <button 
                className="caesar-check-btn" 
                onClick={checkAnswer}
                disabled={answeredCorrectly}
              >
                Verificar
              </button>
            </div>
            <div style={{ marginTop: '10px', fontWeight: 600, color: answeredCorrectly ? '#a6e6a1' : '#ff9999' }}>
              {feedback}
            </div>
          </div>
          <div className="caesar-info">
            Cifrado César: Cada letra se desplaza un número fijo de posiciones en el alfabeto. 
            Por ejemplo, con desplazamiento 3: A se convierte en D, B en E, C en F, etc.
          </div>
        </div>
      </div>
      <button 
        className="complete-btn" 
        onClick={onLevelComplete}
        disabled={!isComplete}
      >
        Completar nivel
      </button>
    </>
  );
};

const PhishingLevel = ({ onComplete, isComplete, onLevelComplete }) => {
  const emails = [
    {
      from: "notificaciones@banco-santander.com",
      subject: "Actualización de seguridad requerida",
      body: "Estimado cliente, hemos detectado actividad inusual en su cuenta. Por favor, verifique su identidad haciendo clic aquí: http://banco-santander-seguridad.xyz/verify dentro de las próximas 24 horas o su cuenta será suspendida.",
      isPhishing: true,
      explanation: "URL sospechosa (.xyz), lenguaje urgente y amenazas de suspensión son señales de phishing."
    },
    {
      from: "soporte@amazon.es",
      subject: "Confirmación de tu pedido",
      body: "Tu pedido ha sido confirmado y será enviado en 2-3 días laborables. Puedes hacer seguimiento en tu cuenta de Amazon. Gracias por tu compra.",
      isPhishing: false,
      explanation: "Email legítimo sin solicitudes sospechosas ni enlaces extraños."
    },
    {
      from: "premios@loteria-nacional.com",
      subject: "Has ganado 500.000 euros",
      body: "Usted ha sido seleccionado como ganador de nuestro sorteo especial. Para reclamar su premio de 500.000 euros, envíe sus datos bancarios y una copia de su DNI a este correo urgentemente.",
      isPhishing: true,
      explanation: "Promesas de dinero fácil, solicitud de datos personales y urgencia son claros indicios de phishing."
    },
    {
      from: "recursos.humanos@empresa.com",
      subject: "Recordatorio: Reunión de equipo mañana",
      body: "Buenos días, recuerda que mañana tenemos reunión de equipo a las 10:00 en la sala de conferencias. Por favor, confirma tu asistencia respondiendo a este correo.",
      isPhishing: false,
      explanation: "Email corporativo normal sin elementos sospechosos."
    },
    {
      from: "servicio@paypal-secure.net",
      subject: "Tu cuenta de PayPal ha sido limitada",
      body: "Hemos detectado un problema con tu cuenta. Necesitamos que verifiques tu información inmediatamente haciendo clic aquí: http://paypal-verification.tk/login. De lo contrario, tu cuenta será cerrada permanentemente en 48 horas.",
      isPhishing: true,
      explanation: "Dominio falso (.net en lugar de .com), URL sospechosa (.tk) y táctica de presión con límite de tiempo."
    }
  ];

  const [shuffledEmails] = useState(() => {
    const shuffled = [...emails];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled.slice(0, 5);
  });

  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [showFeedback, setShowFeedback] = useState(false);
  const [buttonsDisabled, setButtonsDisabled] = useState(false);

  const checkAnswer = (isPhishingAnswer) => {
    const email = shuffledEmails[currentIndex];
    const isCorrect = isPhishingAnswer === email.isPhishing;
    
    const newAnsweredCount = answeredCount + 1;
    const newScore = isCorrect ? score + 1 : score;
    
    setAnsweredCount(newAnsweredCount);
    setScore(newScore);
    setFeedback((isCorrect ? '✓ Correcto' : '✗ Incorrecto') + ': ' + email.explanation);
    setShowFeedback(true);
    setButtonsDisabled(true);
    
    setTimeout(() => {
      if (currentIndex < 4) {
        setCurrentIndex(currentIndex + 1);
        setShowFeedback(false);
        setButtonsDisabled(false);
      } else {
        onComplete();
      }
    }, 3000);
  };

  const currentEmail = shuffledEmails[currentIndex];

  return (
    <>
      <h2>Nivel 2 - Detección de Phishing</h2>
      <p>Identifica correos y mensajes sospechosos. Aprende a distinguir entre emails legítimos y phishing.</p>
      <div className="phishing-container">
        <div className="phishing-score">Correos analizados: {answeredCount}/5</div>
        
        {answeredCount < 5 ? (
          <>
            <div className="email-card">
              <div className="email-header">
                <div className="email-from">De: {currentEmail.from}</div>
                <div className="email-subject">{currentEmail.subject}</div>
              </div>
              <div className="email-body">{currentEmail.body}</div>
            </div>
            
            <div className="phishing-buttons">
              <button 
                className="phishing-btn btn-legit" 
                onClick={() => checkAnswer(false)}
                disabled={buttonsDisabled}
              >
                Correo Legítimo
              </button>
              <button 
                className="phishing-btn btn-phishing" 
                onClick={() => checkAnswer(true)}
                disabled={buttonsDisabled}
              >
                Es Phishing
              </button>
            </div>
            
            {showFeedback && (
              <div className={`phishing-feedback ${feedback.startsWith('✓') ? 'feedback-correct' : 'feedback-wrong'}`}>
                {feedback}
              </div>
            )}
          </>
        ) : (
          <div className={`phishing-feedback feedback-correct`} style={{ display: 'block' }}>
            Juego completado. Puntuación: {score}/5
          </div>
        )}
        
        <div className="phishing-tips">
          <strong>Señales de Phishing:</strong>
          <ul style={{ margin: '8px 0 0 20px', padding: 0 }}>
            <li>Errores ortográficos o gramaticales</li>
            <li>URLs sospechosas o modificadas</li>
            <li>Solicitudes urgentes de información personal</li>
            <li>Remitentes desconocidos o direcciones extrañas</li>
            <li>Ofertas demasiado buenas para ser verdad</li>
          </ul>
        </div>
      </div>
      <button 
        className="complete-btn" 
        onClick={onLevelComplete}
        disabled={!isComplete}
      >
        Completar nivel
      </button>
    </>
  );
};

const WordleLevel = ({ onLevelComplete }) => {
  const palabraSecreta = "sol19gym";
  const pistasUsuario = [
    "Me llamo Sol, y tengo 19 años.",
    "En mi tiempo libre me gusta ir al gimnasio.",
    "Mi madre es inglesa así que en casa a veces hablo en inglés.",
    "Me encantaría aprender más sobre ciberseguridad."
  ];
  const MAX_INTENTOS = 6;
  
  const [intentoActual, setIntentoActual] = useState(0);
  const [terminado, setTerminado] = useState(false);
  const [board, setBoard] = useState(Array(MAX_INTENTOS).fill(null).map(() => Array(8).fill({ letter: '', status: '' })));
  const [input, setInput] = useState('');
  const [status, setStatus] = useState('');

  const probarIntento = () => {
    if (terminado) return;
    
    let guess = input.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
    
    if (guess.length !== 8 || /[^a-z0-9]/.test(guess)) {
      setStatus("Introduce exactamente 8 caracteres");
      return;
    }
    
    const secreto = palabraSecreta.toLowerCase();
    const secretoMap = {};
    for (const ch of secreto) secretoMap[ch] = (secretoMap[ch] || 0) + 1;
    const result = Array(8).fill('absent');
    
    // Primero marcar correctos
    for (let i = 0; i < 8; i++) {
      if (guess[i] === secreto[i]) {
        result[i] = 'correct';
        secretoMap[guess[i]]--;
      }
    }
    
    // Luego marcar presentes
    for (let i = 0; i < 8; i++) {
      if (result[i] === 'correct') continue;
      const ch = guess[i];
      if (secretoMap[ch] && secretoMap[ch] > 0) {
        result[i] = 'present';
        secretoMap[ch]--;
      }
    }
    
    // Actualizar el tablero
    const newBoard = [...board];
    newBoard[intentoActual] = guess.split('').map((letter, i) => ({
      letter: letter.toUpperCase(),
      status: result[i]
    }));
    setBoard(newBoard);
    
    if (guess === secreto) {
      setTerminado(true);
      setStatus(`✓ Correcto. La contraseña era "${secreto.toUpperCase()}".`);
      return;
    }
    
    if (intentoActual >= MAX_INTENTOS - 1) {
      setTerminado(true);
      setStatus(`Sin intentos. La contraseña era "${secreto.toUpperCase()}".`);
    } else {
      setIntentoActual(intentoActual + 1);
      setStatus(`Intentos: ${intentoActual + 1}/${MAX_INTENTOS}`);
    }
    
    setInput('');
  };

  const resetGame = () => {
    setIntentoActual(0);
    setTerminado(false);
    setBoard(Array(MAX_INTENTOS).fill(null).map(() => Array(8).fill({ letter: '', status: '' })));
    setInput('');
    setStatus('');
  };

  return (
    <>
      <h2>Nivel 3 - Contraseñas Seguras</h2>
      <p>Aprende sobre contraseñas seguras adivinando la contraseña basada en pistas del usuario.</p>
      <div className="wordle-container">
        <div className="wordle-hint">
          {pistasUsuario.map((pista, i) => (
            <div key={i} style={{ marginBottom: '4px' }}>{pista}</div>
          ))}
        </div>
        
        <div className="wordle-grid">
          {board.map((row, rowIndex) => (
            <div key={rowIndex} className="wordle-row">
              {row.map((tile, colIndex) => (
                <div 
                  key={colIndex} 
                  className="wordle-tile"
                  style={{
                    background: tile.status === 'correct' ? '#a6e6a1' : 
                               tile.status === 'present' ? '#ffe78a' : '#e1d7e6'
                  }}
                >
                  {tile.letter}
                </div>
              ))}
            </div>
          ))}
        </div>
        
        <div className="wordle-controls">
          <input
            className="wordle-input"
            type="text"
            maxLength="8"
            placeholder="8 letras"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && probarIntento()}
            disabled={terminado}
          />
          <button className="wordle-btn" onClick={probarIntento} disabled={terminado}>
            Probar
          </button>
          <button className="wordle-btn secondary" onClick={resetGame}>
            Reiniciar
          </button>
        </div>
        
        <div className="wordle-legend">
          Verde = correcta | Amarillo = está pero en otro sitio | Lila = no está
        </div>
        
        <div className="wordle-status">{status}</div>
      </div>
      <button className="complete-btn" onClick={onLevelComplete}>
        Completar nivel
      </button>
    </>
  );
};

const FinalScreen = () => {
  return (
    <div style={{ textAlign: 'center', padding: '40px 20px' }}>
      <h2 style={{ color: '#d7b0f5', marginBottom: '20px' }}>¡Felicidades!</h2>
      <p style={{ fontSize: '18px', marginBottom: '30px' }}>
        Se nota que tienes talento para la ciberseguridad
      </p>
      <img 
        src="https://i.ibb.co/7XwFV8w/cybersecurity-expert.png" 
        alt="Experta en ciberseguridad" 
        style={{ 
          maxWidth: '400px', 
          width: '100%', 
          height: 'auto', 
          borderRadius: '12px', 
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          margin: '0 auto'
        }}
      />
      <div style={{ 
        marginTop: '30px', 
        padding: '20px', 
        background: 'linear-gradient(90deg, rgba(215,176,245,0.12), rgba(246,203,224,0.12))', 
        borderRadius: '12px', 
        border: '1px solid rgba(180,140,200,0.18)' 
      }}>
        <p style={{ fontSize: '16px', fontWeight: 600, marginBottom: '10px' }}>
          Has completado todos los niveles:
        </p>
        <ul style={{ listStyle: 'none', padding: 0, margin: '10px 0' }}>
          <li style={{ margin: '8px 0' }}>✓ Nivel 1: Cifrado César</li>
          <li style={{ margin: '8px 0' }}>✓ Nivel 2: Detección de Phishing</li>
          <li style={{ margin: '8px 0' }}>✓ Nivel 3: Contraseñas Seguras</li>
        </ul>
        <p style={{ marginTop: '20px', fontStyle: 'italic', color: '#d7b0f5' }}>
          Continúa aprendiendo sobre ciberseguridad para proteger tu información y la de los demás.
        </p>
      </div>
    </div>
  );
};

export default HandsUpGame;
