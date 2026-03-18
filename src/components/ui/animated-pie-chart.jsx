import React, { useState, useEffect } from 'react';

const AnimatedPieChart = ({ data, size = 280 }) => {
  const [animatedData, setAnimatedData] = useState([]);
  const [isAnimating, setIsAnimating] = useState(true);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [pulseAnimation, setPulseAnimation] = useState(false);

  const colors = [
    { gradient: 'from-blue-500 via-blue-600 to-blue-700', solid: '#3B82F6', shadow: 'rgba(59, 130, 246, 0.4)' },
    { gradient: 'from-emerald-500 via-emerald-600 to-emerald-700', solid: '#10B981', shadow: 'rgba(16, 185, 129, 0.4)' },
    { gradient: 'from-purple-500 via-purple-600 to-purple-700', solid: '#8B5CF6', shadow: 'rgba(139, 92, 246, 0.4)' },
    { gradient: 'from-orange-500 via-orange-600 to-orange-700', solid: '#F97316', shadow: 'rgba(249, 115, 22, 0.4)' },
    { gradient: 'from-pink-500 via-pink-600 to-pink-700', solid: '#EC4899', shadow: 'rgba(236, 72, 153, 0.4)' },
    { gradient: 'from-indigo-500 via-indigo-600 to-indigo-700', solid: '#6366F1', shadow: 'rgba(99, 102, 241, 0.4)' },
    { gradient: 'from-red-500 via-red-600 to-red-700', solid: '#EF4444', shadow: 'rgba(239, 68, 68, 0.4)' },
    { gradient: 'from-yellow-500 via-yellow-600 to-yellow-700', solid: '#EAB308', shadow: 'rgba(234, 179, 8, 0.4)' }
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedData(data);
      setTimeout(() => setIsAnimating(false), 500);
    }, 300);
    return () => clearTimeout(timer);
  }, [data]);

  useEffect(() => {
    if (!isAnimating) {
      setPulseAnimation(true);
      const pulseTimer = setTimeout(() => setPulseAnimation(false), 2000);
      return () => clearTimeout(pulseTimer);
    }
  }, [isAnimating]);

  const total = data.reduce((sum, item) => sum + item.value, 0);
  const center = size / 2;
  const radius = size * 0.35;
  const hoverRadius = size * 0.38;

  let cumulativePercentage = 0;

  const createPath = (percentage, startAngle, isHovered = false, isOther = false) => {
    const currentRadius = isHovered ? hoverRadius : radius;
    const angle = (percentage / 100) * 360;
    const endAngle = startAngle + angle;
    
    const x1 = center + currentRadius * Math.cos((startAngle * Math.PI) / 180);
    const y1 = center + currentRadius * Math.sin((startAngle * Math.PI) / 180);
    const x2 = center + currentRadius * Math.cos((endAngle * Math.PI) / 180);
    const y2 = center + currentRadius * Math.sin((endAngle * Math.PI) / 180);
    
    const largeArc = angle > 180 ? 1 : 0;
    
    return `M ${center} ${center} L ${x1} ${y1} A ${currentRadius} ${currentRadius} 0 ${largeArc} 1 ${x2} ${y2} Z`;
  };

  const handleMouseEnter = (index) => {
    setHoveredIndex(index);
  };

  const handleMouseLeave = () => {
    setHoveredIndex(null);
  };

  const getSegmentOpacity = (index) => {
    if (hoveredIndex === null) return 1;
    return hoveredIndex === index ? 1 : 0.2;
  };

  const getSegmentScale = (index) => {
    if (hoveredIndex === null) return 1;
    return hoveredIndex === index ? 1.05 : 0.95;
  };

  return (
    <div className="flex flex-col items-center space-y-6">
      <div className="relative group">
        {/* Glow effect */}
        <div className={`absolute inset-0 rounded-full transition-all duration-1000 ${pulseAnimation ? 'animate-pulse' : ''}`} 
             style={{
               background: hoveredIndex !== null 
                 ? `radial-gradient(circle, ${colors[hoveredIndex % colors.length].shadow} 0%, transparent 70%)`
                 : 'radial-gradient(circle, rgba(139, 92, 246, 0.1) 0%, transparent 70%)'
             }} />
        
        <svg width={size} height={size} className="transform -rotate-90 relative z-10">
          <defs>
            {colors.map((color, index) => (
              <React.Fragment key={index}>
                <linearGradient id={`gradient-${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor={color.solid} stopOpacity="0.9" />
                  <stop offset="50%" stopColor={color.solid} stopOpacity="1" />
                  <stop offset="100%" stopColor={color.solid} stopOpacity="0.8" />
                </linearGradient>
                <filter id={`glow-${index}`}>
                  <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                  <feMerge> 
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/> 
                  </feMerge>
                </filter>
              </React.Fragment>
            ))}
          </defs>
          
          {/* Background circle with gradient */}
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke="url(#bg-gradient)"
            strokeWidth="2"
            opacity="0.1"
          />
          
          <defs>
            <linearGradient id="bg-gradient">
              <stop offset="0%" stopColor="#e2e8f0" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </linearGradient>
          </defs>
          
          {/* Animated segments */}
          {animatedData.map((item, index) => {
            const percentage = (item.value / total) * 100;
            const startAngle = cumulativePercentage * 3.6;
            const isHovered = hoveredIndex === index;
            const isOther = hoveredIndex !== null && hoveredIndex !== index;
            const path = createPath(percentage, startAngle, isHovered, isOther);
            
            cumulativePercentage += percentage;
            
            return (
              <g key={item.label}>
                {/* Shadow/glow effect for hovered segment */}
                {isHovered && (
                  <path
                    d={path}
                    fill={colors[index % colors.length].solid}
                    opacity="0.3"
                    filter={`url(#glow-${index % colors.length})`}
                    className="animate-pulse"
                  />
                )}
                
                {/* Main segment */}
                <path
                  d={path}
                  fill={`url(#gradient-${index % colors.length})`}
                  className="cursor-pointer transition-all duration-500 ease-out"
                  style={{
                    opacity: getSegmentOpacity(index),
                    transform: `scale(${getSegmentScale(index)})`,
                    transformOrigin: `${center}px ${center}px`,
                    animationDelay: `${index * 150}ms`,
                    filter: isHovered ? `drop-shadow(0 0 10px ${colors[index % colors.length].shadow})` : 'none'
                  }}
                  onMouseEnter={() => handleMouseEnter(index)}
                  onMouseLeave={handleMouseLeave}
                />
                
                {/* Animated border for hovered segment */}
                {isHovered && (
                  <path
                    d={path}
                    fill="none"
                    stroke={colors[index % colors.length].solid}
                    strokeWidth="3"
                    className="animate-pulse"
                    opacity="0.8"
                  />
                )}
              </g>
            );
          })}
        </svg>
        
        {/* Enhanced center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <div className="text-center transform transition-all duration-500" 
               style={{
                 transform: hoveredIndex !== null ? 'scale(1.1)' : 'scale(1)'
               }}>
            {hoveredIndex !== null ? (
              <>
                <p className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent animate-pulse">
                  ${animatedData[hoveredIndex]?.value.toFixed(0)}
                </p>
                <p className="text-sm font-medium text-slate-700 capitalize">
                  {animatedData[hoveredIndex]?.label}
                </p>
                <p className="text-xs text-slate-500">
                  {((animatedData[hoveredIndex]?.value / total) * 100).toFixed(1)}%
                </p>
              </>
            ) : (
              <>
                <p className="text-3xl font-bold bg-gradient-to-r from-slate-700 to-slate-900 bg-clip-text text-transparent">
                  ${total.toFixed(0)}
                </p>
                <p className="text-sm text-slate-500 font-medium">Total Spent</p>
                <p className="text-xs text-slate-400">{data.length} categories</p>
              </>
            )}
          </div>
        </div>
        
        {/* Floating particles effect */}
        {hoveredIndex !== null && (
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="absolute w-2 h-2 rounded-full animate-ping"
                style={{
                  background: colors[hoveredIndex % colors.length].solid,
                  left: `${20 + i * 15}%`,
                  top: `${30 + (i % 2) * 40}%`,
                  animationDelay: `${i * 200}ms`,
                  animationDuration: '2s'
                }}
              />
            ))}
          </div>
        )}
      </div>
      
      {/* Enhanced Legend */}
      <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
        {data.map((item, index) => (
          <div 
            key={item.label} 
            className="flex items-center space-x-3 group cursor-pointer p-2 rounded-lg transition-all duration-300 hover:bg-slate-50"
            onMouseEnter={() => handleMouseEnter(index)}
            onMouseLeave={handleMouseLeave}
            style={{
              opacity: getSegmentOpacity(index),
              transform: `scale(${hoveredIndex === index ? 1.05 : 1})`,
            }}
          >
            <div 
              className={`w-4 h-4 rounded-full bg-gradient-to-r ${colors[index % colors.length].gradient} transition-all duration-300 shadow-lg`}
              style={{
                transform: hoveredIndex === index ? 'scale(1.2)' : 'scale(1)',
                boxShadow: hoveredIndex === index ? `0 0 15px ${colors[index % colors.length].shadow}` : 'none'
              }}
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-700 truncate capitalize transition-colors duration-300">
                {item.label}
              </p>
              <p className="text-xs text-slate-500 font-medium">
                ${item.value.toFixed(0)} • {((item.value / total) * 100).toFixed(1)}%
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnimatedPieChart;