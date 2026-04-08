import { motion } from 'framer-motion';
import { getPlantBehavior } from '../../utils/animationNormalizer';

export default function Plant({ data, index }) {
  const { stage, scale, color } = getPlantBehavior(data.price_change_percentage_24h);
  
  // Spread plants out horizontally
  const leftPos = `${20 + (index * 15)}vw`;

  // Draw a simple plant SVG based on stage
  const renderPlantShape = () => {
    switch (stage) {
      case 'tree':
        return (
          <svg width="150" height="200" viewBox="0 0 150 200" fill="none">
            {/* Trunk */}
            <path d="M75 200Q75 120 75 80" stroke="#78350f" strokeWidth="20" strokeLinecap="round" />
            <path d="M75 130Q50 100 40 90" stroke="#78350f" strokeWidth="12" strokeLinecap="round" />
            <path d="M75 140Q100 110 110 100" stroke="#78350f" strokeWidth="10" strokeLinecap="round" />
            
            {/* Leaves Canopy (multiple overlapping circles) */}
            <circle cx="75" cy="60" r="45" fill="#16a34a" />
            <circle cx="45" cy="80" r="35" fill="#15803d" />
            <circle cx="105" cy="80" r="35" fill="#15803d" />
            <circle cx="75" cy="30" r="40" fill="#22c55e" />
            
            {/* Golden fruits or sparkles for high profit */}
            <circle cx="60" cy="40" r="8" fill="#fef08a">
               <animate attributeName="r" values="6;9;6" dur="2s" repeatCount="indefinite"/>
            </circle>
            <circle cx="90" cy="60" r="8" fill="#fef08a">
               <animate attributeName="r" values="6;9;6" dur="2.5s" repeatCount="indefinite"/>
            </circle>
            <circle cx="75" cy="85" r="8" fill="#fef08a">
               <animate attributeName="r" values="6;9;6" dur="3s" repeatCount="indefinite"/>
            </circle>
          </svg>
        );
      case 'dead':
        return (
          <svg width="40" height="80" viewBox="0 0 40 80" fill="none">
            <path d="M20 80L20 40" stroke={color} strokeWidth="4" />
            <path d="M20 60L10 70" stroke={color} strokeWidth="3" />
            <path d="M20 50L30 60" stroke={color} strokeWidth="3" />
            {/* Withered/broken top */}
            <path d="M20 40L30 30" stroke={color} strokeWidth="2" />
          </svg>
        );
      case 'wither':
        return (
           <svg width="40" height="80" viewBox="0 0 40 80" fill="none">
            <path d="M20 80Q20 50 10 30" stroke={color} strokeWidth="5" fill="none" />
            <circle cx="10" cy="30" r="10" fill={color} fillOpacity="0.5" />
          </svg>
        );
      case 'sprout':
        return (
          <svg width="60" height="100" viewBox="0 0 60 100" fill="none">
            <path d="M30 100C30 70 30 50 30 30" stroke="#16a34a" strokeWidth="6" />
            <ellipse cx="20" cy="60" rx="15" ry="5" transform="rotate(-30 20 60)" fill="#22c55e" />
            <ellipse cx="40" cy="50" rx="15" ry="5" transform="rotate(30 40 50)" fill="#22c55e" />
            <circle cx="30" cy="30" r="12" fill={color} />
          </svg>
        );
      case 'bloom':
      default:
        return (
          <svg width="100" height="140" viewBox="0 0 100 140" fill="none">
            {/* Stem */}
            <path d="M50 140Q50 90 50 50" stroke="#15803d" strokeWidth="8" />
            {/* Leaves */}
            <ellipse cx="30" cy="90" rx="25" ry="10" transform="rotate(-20 30 90)" fill="#16a34a" />
            <ellipse cx="70" cy="80" rx="25" ry="10" transform="rotate(20 70 80)" fill="#16a34a" />
            {/* Flower Petals */}
            <circle cx="50" cy="50" r="30" fill={color} opacity="0.8">
               <animate attributeName="r" values="28;32;28" dur="3s" repeatCount="indefinite"/>
            </circle>
            <circle cx="50" cy="20" r="15" fill="#fef08a" />
            <circle cx="50" cy="80" r="15" fill="#fef08a" />
            <circle cx="20" cy="50" r="15" fill="#fef08a" />
            <circle cx="80" cy="50" r="15" fill="#fef08a" />
            {/* Center */}
            <circle cx="50" cy="50" r="18" fill="#eab308" />
          </svg>
        );
    }
  };

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale, opacity: 1 }}
      transition={{ duration: 1.5, type: 'spring', delay: index * 0.2 }}
      style={{
        position: 'absolute',
        bottom: '15%', /* Line up exactly with the dirt surface */
        left: leftPos,
        transformOrigin: 'bottom center',
        zIndex: 20
      }}
    >
      <div className="relative group cursor-pointer transition-transform hover:scale-110">
        <div style={{ filter: `drop-shadow(0 0 15px ${color}66)` }}>
            {renderPlantShape()}
        </div>
        
        {/* Tooltip on hover */}
        <div className="absolute bottom-[100%] left-1/2 transform -translate-x-1/2 mb-4 bg-black/80 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-50">
          <div className="font-bold text-center">{data.name}</div>
          <div style={{ color }}>{data.current_price?.toLocaleString()} ₩ ({data.price_change_percentage_24h?.toFixed(2)}%)</div>
        </div>
      </div>
    </motion.div>
  );
}
