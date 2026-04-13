import React, { useState } from 'react'

const Image = () => {
  const [isZoomed, setIsZoomed] = useState(false)

  const handleImageClick = () => {
    setIsZoomed(true)
  }

  const handleClose = () => {
    setIsZoomed(false)
  }

  return (
    <>
      {/* Original Image with Effects */}
      <div 
        className="relative h-full w-full overflow-hidden bg-gradient-to-br from-gray-900 via-black to-gray-900 cursor-pointer transition-transform duration-300 hover:scale-105"
        onClick={handleImageClick}
      >
        
        {/* Background Image */}
        <img
          src="/images/anurag_pic.jpeg"
          alt="Portfolio"
          className="h-full w-full object-cover object-top opacity-90"
        />

        {/* Subtle Dark Vignette */}
        <div className="absolute inset-0 bg-gradient-radial from-transparent via-black/20 to-black/60"></div>

        {/* Animated Glow Effect */}
        <div 
          className="absolute inset-0 opacity-40"
          style={{
            background: 'radial-gradient(circle at 50% 40%, rgba(59, 130, 246, 0.15) 0%, transparent 50%)',
            animation: 'gentleGlow 12s ease-in-out infinite',
            mixBlendMode: 'screen'
          }}
        ></div>

        {/* Floating Light Particles */}
        <div 
          className="absolute top-0 left-1/4 h-96 w-96 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(96, 165, 250, 0.1) 0%, transparent 70%)',
            filter: 'blur(80px)',
            animation: 'floatParticle1 18s ease-in-out infinite'
          }}
        ></div>

        <div 
          className="absolute bottom-0 right-1/4 h-80 w-80 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(139, 92, 246, 0.08) 0%, transparent 70%)',
            filter: 'blur(70px)',
            animation: 'floatParticle2 20s ease-in-out infinite'
          }}
        ></div>

        {/* Subtle Spotlight Sweep */}
        <div 
          className="absolute -top-20 left-1/2 h-full w-3/4 -translate-x-1/2"
          style={{
            background: 'linear-gradient(180deg, rgba(255,255,255,0.03) 0%, transparent 60%)',
            animation: 'spotlightSweep 15s ease-in-out infinite',
            transformOrigin: 'top center'
          }}
        ></div>

        {/* Bottom Fade for Text Readability */}
        <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>

        <style>{`
          @keyframes gentleGlow {
            0%, 100% {
              transform: scale(1) translate(0, 0);
              opacity: 0.3;
            }
            33% {
              transform: scale(1.2) translate(5%, -5%);
              opacity: 0.5;
            }
            66% {
              transform: scale(0.9) translate(-5%, 5%);
              opacity: 0.4;
            }
          }

          @keyframes floatParticle1 {
            0%, 100% {
              transform: translate(0, 0) scale(1);
              opacity: 0.4;
            }
            50% {
              transform: translate(30%, -20%) scale(1.1);
              opacity: 0.6;
            }
          }

          @keyframes floatParticle2 {
            0%, 100% {
              transform: translate(0, 0) scale(1);
              opacity: 0.3;
            }
            50% {
              transform: translate(-25%, 15%) scale(1.15);
              opacity: 0.5;
            }
          }

          @keyframes spotlightSweep {
            0%, 100% {
              transform: translateX(-50%) translateY(0) rotate(-2deg);
              opacity: 0.6;
            }
            50% {
              transform: translateX(-50%) translateY(-10%) rotate(2deg);
              opacity: 0.9;
            }
          }

          @keyframes zoomIn {
            from {
              transform: scale(0.5);
              opacity: 0;
            }
            to {
              transform: scale(1);
              opacity: 1;
            }
          }

          @keyframes fadeIn {
            from {
              opacity: 0;
            }
            to {
              opacity: 1;
            }
          }
        `}</style>
      </div>

      {/* Full Page Zoom Modal */}
      {isZoomed && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black cursor-pointer"
          onClick={handleClose}
          style={{
            animation: 'fadeIn 0.3s ease-out'
          }}
        >
          {/* Close Button */}
          <button 
            className="absolute top-8 right-8 text-white text-4xl font-light hover:text-gray-300 transition-colors z-10"
            onClick={handleClose}
          >
            ×
          </button>

          {/* Zoomed Image */}
          <div 
            className="relative w-full h-full flex items-center justify-center p-8"
            style={{
              animation: 'zoomIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)'
            }}
          >
            <img
              src="/images/anurag_pic.jpeg"
              alt="Portfolio Full View"
              className="max-h-full max-w-full object-contain"
            />

            {/* Ambient Glow Around Image */}
            <div 
              className="absolute inset-0 flex items-center justify-center"
              style={{
                filter: 'blur(100px)',
                opacity: 0.3
              }}
            >
              <div className="w-1/2 h-1/2 bg-blue-500/30 rounded-full"></div>
            </div>
          </div>

          {/* Instruction Text */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 text-sm">
            Click anywhere to close
          </div>
        </div>
      )}
    </>
  )
}

export default Image