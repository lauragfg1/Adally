import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import RoleModal from './RoleModal';
import { techPathsData } from '../data/techPaths';

const GraphCanvas = ({ highlightedPath, recommendedJob }) => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [selectedRole, setSelectedRole] = useState(null);
  const [nodes, setNodes] = useState([]);
  const [hoveredNode, setHoveredNode] = useState(null);
  const [hoveredLine, setHoveredLine] = useState(null);
  const animationProgress = useRef(0);
  const animationRef = useRef(null);
  const pulseTime = useRef(0); // Para el efecto de parpadeo

 // Configuración de líneas de metro con intersecciones y ramales
  const metroLines = {
    logicas: {
      color: '#3b82f6', // azul
      name: '💻 Logicas',
      startX: 200,
      startY: 60,
      stations: [
        { name: 'Ingeniería Informática', x: 300, y: 60 },
        { name: 'Ingeniería del Software', x: 405, y: 170 },
        { name: 'Ingeniería de Computadores', x: 510, y: 280, shared: ['logicas', 'constructoras'] },
        { name: 'Ciencia de Datos', x: 550, y: 360 },
        { name: 'Desarrollo de Videojuegos', x: 620, y: 360, shared: ['logicas', 'creativas'] },
        { name: 'Inteligencia Artificial', x: 730, y: 360, shared: ['logicas'] },
        { name: 'Matematicas', x: 840, y: 360, shared: ['logicas', 'cientificas'] },
        { name: 'Ciberseguridad', x: 950, y: 360 }
      ]
    },

    visionarias: {
      color: '#16a34a', // verde
      name: '🌱 Eco-friendly',
      startX: 200,
      startY: 150,
      stations: [
        { name: 'Ciencias Ambientales', x: 910, y: 430, shared: ['visionarias', 'cientificas'] },
        { name: 'Energías Renovables', x: 1100, y: 400 },
        { name: 'Ingeniería Ambiental', x: 1170, y: 280, shared: ['visionarias', 'constructoras'] },
        { name: 'Ingeniería en Energías Renovables', x: 1250, y: 150 },
      ]
    },

    cientificas: {
      color: '#fbbf24', // amarillo
      name: '🔬 Cientificas',
      startX: 200,
      startY: 240,
      stations: [
        { name: 'Biotecnología', x: 750, y: 80 },
        { name: 'Bioquímica', x: 840, y: 140 },
        { name: 'Física', x: 840, y: 210 },
        { name: 'Ingeniería Biomédica', x: 840, y: 280, shared: ['cientificas', 'constructoras'] },
        { name: 'Matematicas', x: 840, y: 360, shared: ['cientificas', 'logicas'] },
        { name: 'Ciencias Ambientales', x: 910, y: 430, shared: ['cientificas', 'visionarias'] },
        { name: 'Química', x: 950, y: 480 },
        { name: 'Ciencia de Materiales', x: 1000, y: 530 }
      ]
    },

    creativas: {
  color: '#ff00ff', // magenta
      name: '🎨 Creativas',
      startX: 200,
      startY: 330,
      stations: [
        { name: 'Animación y Realidad Virtual', x: 300, y: 510 },
        { name: 'UX UI', x: 450, y: 510 },
        { name: 'Diseño Sostenible', x: 600, y: 450, shared: ['creativas', 'visionarias'] },
        { name: 'Desarrollo de Videojuegos', x: 620, y: 360, shared: ['creativas', 'logicas'] },
        { name: 'Diseño Industrial', x: 620, y: 280, shared: ['creativas', 'constructoras'] },
        { name: 'Ingeniería Multimedia', x: 620, y: 170 },
        { name: 'Ingeniería del Sonido e Imagen', x: 620, y: 60 }
      ]
    },

    constructoras: {
      color: '#f97316', // naranja
      name: '🏗️ Constructoras',
      startX: 200,
      startY: 420,
      stations: [
  { name: 'Ingeniería Mecánica', x: 400, y: 280 },
  { name: 'Ingeniería de Computadores', x: 510, y: 280, shared: ['constructoras', 'logicas'] },
  { name: 'Diseño Industrial', x: 620, y: 280, shared: ['constructoras', 'creativas'] },
  { name: 'Ingeniería Electrónica', x: 730, y: 280 },
  { name: 'Ingeniería Biomédica', x: 840, y: 280, shared: ['constructoras', 'cientificas'] },
  { name: 'Ingeniería Robótica', x: 950, y: 280 },
  { name: 'Ingeniería Aeroespacial', x: 1060, y: 280 },
  { name: 'Ingeniería Ambiental', x: 1170, y: 280, shared: ['constructoras', 'visionarias'] },
  { name: 'Ingeniería Civil', x: 1280, y: 280 }
      ]
    }
  };

  // Generar rutas y conexiones entre nodos
  const generatePaths = () => {
    const paths = [];
    const pathKeys = Object.keys(metroLines);

    pathKeys.forEach(lineKey => {
      const line = metroLines[lineKey];
      const stations = line.stations;

      for (let i = 0; i < stations.length - 1; i++) {
        const from = stations[i];
        const to = stations[i + 1];
        
        paths.push({
          from,
          to,
          color: line.color,
          lineKey,
          lineName: line.name
        });
      }
    });

    return paths;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = container.getBoundingClientRect();
    
    canvas.width = 1600 * dpr;
    canvas.height = 900 * dpr;
    canvas.style.width = '100%';
    canvas.style.height = 'auto';

    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);

    const paths = generatePaths();
    const allNodes = [];

    // Recopilar todos los nodos únicos
    Object.keys(metroLines).forEach(lineKey => {
      const line = metroLines[lineKey];
      line.stations.forEach(station => {
        const existing = allNodes.find(n => n.x === station.x && n.y === station.y);
        if (!existing) {
          allNodes.push({
            ...station,
            lines: station.shared || [lineKey],
            primaryColor: line.color,
            lineName: line.name
          });
        }
      });
    });

    setNodes(allNodes);

    // Función de animación
    const animate = () => {
      ctx.clearRect(0, 0, 1600, 900);

      const progress = Math.min(animationProgress.current, 1);

      // Dibujar el fondo estilo "metro realista"
      ctx.fillStyle = '#f5f5f0';
      ctx.fillRect(0, 0, 1600, 900);
      
      // Cuadrícula sutil de fondo
      ctx.strokeStyle = 'rgba(200, 200, 200, 0.15)';
      ctx.lineWidth = 1;
      for (let x = 0; x < 1600; x += 50) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, 900);
        ctx.stroke();
      }
      for (let y = 0; y < 900; y += 50) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(1600, y);
        ctx.stroke();
      }

      // Dibujar todas las líneas de metro con líneas rectas
      paths.forEach((path, index) => {
        const pathProgress = Math.max(0, Math.min(1, (progress * paths.length - index) / 1.2));
        
        if (pathProgress > 0) {
          const { from, to, color, lineKey } = path;
          const isHighlighted = highlightedPath === lineKey || hoveredLine === lineKey;

          ctx.beginPath();
          ctx.moveTo(from.x, from.y);

          if (pathProgress < 1) {
            // Dibujar línea recta progresiva
            const currentX = from.x + (to.x - from.x) * pathProgress;
            const currentY = from.y + (to.y - from.y) * pathProgress;
            ctx.lineTo(currentX, currentY);
          } else {
            // Línea completa recta
            ctx.lineTo(to.x, to.y);
          }

          // Estilo de línea de metro realista
          ctx.strokeStyle = color;
          ctx.lineWidth = isHighlighted ? 14 : 11;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          
          // Sombra sutil para profundidad
          ctx.shadowColor = 'rgba(0, 0, 0, 0.15)';
          ctx.shadowBlur = 4;
          ctx.shadowOffsetX = 0;
          ctx.shadowOffsetY = 2;
          
          ctx.globalAlpha = isHighlighted ? 1 : 0.85;
          ctx.stroke();
          
          // Borde interno blanco para efecto 3D
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
          ctx.lineWidth = isHighlighted ? 5 : 4;
          ctx.shadowColor = 'transparent';
          ctx.stroke();
          
          ctx.globalAlpha = 1;
          ctx.shadowColor = 'transparent';
        }
      });

      // Dibujar nodos (estaciones de metro)
      allNodes.forEach((node, index) => {
        const nodeProgress = Math.max(0, (progress * allNodes.length - index) / 2);

        if (nodeProgress > 0.3) {
          const isShared = node.lines && node.lines.length > 1;
          const isHighlighted = (node.lines && node.lines.includes(highlightedPath)) || (recommendedJob && node.name === recommendedJob);
          const isRecommended = recommendedJob && node.name === recommendedJob;
          
          // Calcular el efecto de parpadeo para el nodo recomendado
          const pulseScale = isRecommended ? 1 + Math.sin(pulseTime.current * 3) * 0.3 : 1;
          const pulseGlow = isRecommended ? 20 + Math.sin(pulseTime.current * 3) * 12 : 0;
          
          const nodeSize = isShared ? 15 : (isHighlighted ? 13 : 11);
          const finalNodeSize = nodeSize * pulseScale;

          // Sombra más pronunciada para efecto 3D
          if (isRecommended) {
            ctx.shadowColor = node.primaryColor;
            ctx.shadowBlur = pulseGlow;
            ctx.shadowOffsetX = 0;
            ctx.shadowOffsetY = 0;
          } else {
            ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
            ctx.shadowBlur = 6;
            ctx.shadowOffsetX = 2;
            ctx.shadowOffsetY = 3;
          }

          // Anillo exterior (borde de la estación)
          ctx.beginPath();
          ctx.arc(node.x, node.y, finalNodeSize + 4, 0, Math.PI * 2);
          ctx.fillStyle = '#ffffff';
          ctx.fill();
          ctx.strokeStyle = '#2d3748';
          ctx.lineWidth = 2.5;
          ctx.stroke();

          ctx.shadowColor = 'transparent';

          // Si es estación compartida (intercambiador)
          if (isShared && node.lines) {
            // Fondo blanco
            ctx.beginPath();
            ctx.arc(node.x, node.y, finalNodeSize, 0, Math.PI * 2);
            ctx.fillStyle = '#ffffff';
            ctx.fill();

            // Dibujar sectores de colores
            const angleStep = (Math.PI * 2) / node.lines.length;
            node.lines.forEach((lineKey, i) => {
              const startAngle = angleStep * i - Math.PI / 2;
              const endAngle = angleStep * (i + 1) - Math.PI / 2;
              
              ctx.beginPath();
              ctx.arc(node.x, node.y, finalNodeSize - 1, startAngle, endAngle);
              ctx.lineTo(node.x, node.y);
              ctx.closePath();
              ctx.fillStyle = metroLines[lineKey].color;
              ctx.fill();
            });

            // Círculo blanco central
            ctx.beginPath();
            ctx.arc(node.x, node.y, finalNodeSize - 6, 0, Math.PI * 2);
            ctx.fillStyle = '#ffffff';
            ctx.fill();
            
            // Símbolo de transferencia
            ctx.font = 'bold 9px Arial';
            ctx.fillStyle = '#2d3748';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
          } else {
            // Estación simple
            ctx.beginPath();
            ctx.arc(node.x, node.y, finalNodeSize, 0, Math.PI * 2);
            ctx.fillStyle = node.primaryColor;
            ctx.fill();

            // Borde blanco interior para efecto volumétrico
            ctx.beginPath();
            ctx.arc(node.x, node.y, finalNodeSize - 2.5, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
            ctx.lineWidth = 1.5;
            ctx.stroke();
          }
          
          // Indicador especial para el trabajo recomendado
          if (isRecommended) {
            // Anillo animado exterior
            ctx.beginPath();
            ctx.arc(node.x, node.y, finalNodeSize + 10, 0, Math.PI * 2);
            ctx.strokeStyle = node.primaryColor;
            ctx.lineWidth = 3;
            ctx.globalAlpha = 0.6;
            ctx.stroke();
            ctx.globalAlpha = 1;
            
            // Estrella brillante
            ctx.font = 'bold 18px Arial';
            ctx.fillStyle = node.primaryColor;
            ctx.shadowColor = node.primaryColor;
            ctx.shadowBlur = 10;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('✨', node.x, node.y - finalNodeSize - 12);
            ctx.shadowColor = 'transparent';
          }

          // Mostrar nombre en hover
          if (hoveredNode && hoveredNode.x === node.x && hoveredNode.y === node.y) {
            ctx.font = 'bold 12px Arial, sans-serif';
            ctx.fillStyle = '#1f2937';
            
            // Calcular métricas del texto
            const metrics = ctx.measureText(node.name);
            const textHeight = 12; // Altura aproximada del texto
            const paddingX = 10;
            const paddingY = 6;
            
            // Posición del label arriba del nodo con más espacio
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            const labelX = node.x;
            const labelY = node.y - finalNodeSize - 20; // Más separación del nodo
            
            // Dimensiones del fondo
            const bgWidth = metrics.width + paddingX * 2;
            const bgHeight = textHeight + paddingY * 2;
            const bgX = labelX - bgWidth / 2;
            const bgY = labelY - bgHeight / 2;
            
            // Fondo con sombra
            ctx.shadowColor = 'rgba(0, 0, 0, 0.25)';
            ctx.shadowBlur = 10;
            ctx.shadowOffsetX = 0;
            ctx.shadowOffsetY = 2;
            ctx.fillStyle = 'rgba(255, 255, 255, 0.98)';
            ctx.fillRect(bgX, bgY, bgWidth, bgHeight);
            ctx.shadowColor = 'transparent';
            
            // Borde de color
            ctx.strokeStyle = node.primaryColor;
            ctx.lineWidth = 2;
            ctx.strokeRect(bgX, bgY, bgWidth, bgHeight);
            
            // Texto centrado
            ctx.fillStyle = '#1f2937';
            ctx.fillText(node.name, labelX, labelY);
          }
        }
      });

      if (animationProgress.current < 1) {
        animationProgress.current += 0.008;
        animationRef.current = requestAnimationFrame(animate);
      } else {
        // Continuar animando para el efecto de parpadeo
        pulseTime.current += 0.016; // ~60 FPS
        animationRef.current = requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [highlightedPath, hoveredNode, hoveredLine, recommendedJob]);

  const handleCanvasClick = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const scaleX = 1600 / rect.width;
    const scaleY = 900 / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;

    let clickedNode = null;
    let minDistance = Infinity;

    nodes.forEach(node => {
      const distance = Math.sqrt((x - node.x) ** 2 + (y - node.y) ** 2);
      if (distance < 25 && distance < minDistance) {
        minDistance = distance;
        clickedNode = node;
      }
    });

    if (clickedNode) {
      // Mapear lineName a la clave de techPathsData
      const lineKeyMap = {
        '💻 Logicas': 'logicas',
        '🌱 Eco-friendly': 'visionarios',
        '🔬 Cientificas': 'cientificas',
        '🎨 Creativas': 'creativas',
        '🏗️ Constructoras': 'constructoras'
      };
      
      const pathKey = lineKeyMap[clickedNode.lineName];
      const pathData = techPathsData[pathKey];
      
      // Buscar el rol específico en los datos
      let roleInfo = null;
      if (pathData && pathData.roles) {
        roleInfo = pathData.roles.find(r => r.name === clickedNode.name);
      }
      
      // Si encontramos el rol, usar sus datos reales, sino usar datos por defecto
      const roleData = {
        role: roleInfo || {
          name: clickedNode.name,
          description: `Profesión en ${clickedNode.lineName}`,
          employability: 'Alta',
          possibleOutcomes: [],
          mentors: ['Experta del sector'],
          resources: ['Curso especializado', 'Certificación profesional']
        },
        pathName: clickedNode.lineName,
        color: clickedNode.primaryColor
      };
      setSelectedRole(roleData);
    }
  };

  const handleCanvasMouseMove = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const scaleX = 1600 / rect.width;
    const scaleY = 900 / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;

    let hovered = null;
    nodes.forEach(node => {
      const distance = Math.sqrt((x - node.x) ** 2 + (y - node.y) ** 2);
      if (distance < 25) {
        hovered = node;
      }
    });

    setHoveredNode(hovered);
    canvas.style.cursor = hovered ? 'pointer' : 'default';
  };

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-slate-100 via-gray-50 to-slate-100 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center pt-6 pb-4 max-w-6xl mx-auto relative z-10 px-4"
      >
        <div className="relative">
          <h2 className="text-5xl font-bold mb-2">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
              ADALLY EXPRESS
            </span>{' '}
            <span className="inline-block">🚇</span>
          </h2>
        </div>
        <p className="text-gray-600 text-sm">
          {recommendedJob 
            ? `Tu trabajo recomendado "${recommendedJob}" está brillando ✨` 
            : 'Haz clic en cualquier estación para descubrir más información'}
        </p>
      </motion.div>

      <motion.div
        ref={containerRef}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="absolute inset-x-4 top-28 bottom-4 bg-white rounded-2xl shadow-2xl p-4 overflow-hidden border-4 border-gray-800"
        style={{
          boxShadow: '0 10px 40px rgba(0,0,0,0.2), inset 0 0 20px rgba(0,0,0,0.05)'
        }}
      >
        <canvas
          ref={canvasRef}
          onClick={handleCanvasClick}
          onMouseMove={handleCanvasMouseMove}
          className="w-full cursor-pointer"
        />
        
        {/* Leyenda de líneas dentro del mapa */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="absolute top-4 right-4 z-20"
        >
          <div className="bg-white/95 backdrop-blur-md rounded-xl shadow-xl p-4 border border-purple-200">
            <h3 className="text-sm font-bold text-purple-600 mb-3 uppercase tracking-wider">Líneas</h3>
            <div className="grid grid-cols-1 gap-2">
              {Object.entries(metroLines).map(([key, line]) => (
                <div 
                  key={key} 
                  className="flex items-center gap-3 cursor-pointer hover:bg-purple-50 px-3 py-2 rounded-lg transition-all"
                  onMouseEnter={() => setHoveredLine(key)}
                  onMouseLeave={() => setHoveredLine(null)}
                >
                  <div
                    className="w-4 h-4 rounded-full border-2 border-white shadow-md flex-shrink-0 transition-transform"
                    style={{ 
                      backgroundColor: line.color,
                      transform: hoveredLine === key ? 'scale(1.3)' : 'scale(1)'
                    }}
                  />
                  <span className={`text-sm font-medium transition-all ${hoveredLine === key ? 'text-purple-700 font-bold' : 'text-gray-700'}`}>
                    {line.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>

      <AnimatePresence>
        {selectedRole && (
          <RoleModal role={selectedRole} onClose={() => setSelectedRole(null)} />
        )}
      </AnimatePresence>
    </div>
  );
};

export default GraphCanvas;
