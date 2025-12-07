import React from 'react';

const OptimizedGridBackground = () => {
  const gridSize = 50;

  return (
    <div className="relative w-full h-screen bg-gray-950 overflow-hidden">
      {/* Static Grid Lines */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(75, 85, 99, 0.4) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(75, 85, 99, 0.4) 1px, transparent 1px)
          `,
          backgroundSize: `${gridSize}px ${gridSize}px`,
        }}
      />
      
      {/* Interactive Grid Overlay - Using auto-fill with more cells */}
      <div 
        className="absolute inset-0 grid"
        style={{
          gridTemplateColumns: `repeat(auto-fill, ${gridSize}px)`,
          gridTemplateRows: `repeat(auto-fill, ${gridSize}px)`,
          justifyContent: 'space-between',
        }}
      >
        {Array.from({ length: 1000 }).map((_, index) => (
          <div
            key={index}
            className="
              relative
              opacity-0
              hover:opacity-100
              transition-all
              duration-300
              ease-out
              cursor-pointer
              rounded-lg
            "
            style={{
              background: `
                radial-gradient(
                  circle at center,
                  rgba(59, 130, 246, 0.5) 0%,
                  rgba(139, 92, 246, 0.3) 40%,
                  transparent 70%
                )
              `,
              boxShadow: `
                0 0 25px rgba(59, 130, 246, 0.7),
                0 0 50px rgba(139, 92, 246, 0.5),
                inset 0 0 25px rgba(99, 102, 241, 0.4)
              `,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center h-full">
        <div className="text-center p-8 bg-gray-900/70 rounded-2xl backdrop-blur-sm border border-gray-900">
          <h1 className="text-4xl font-bold text-white mb-4">
            Interactive Grid
          </h1>
          <p className="text-gray-300 text-lg">
            Move your cursor around to see the grid glow
          </p>
        </div>
      </div>
    </div>
  );
};

export default OptimizedGridBackground;