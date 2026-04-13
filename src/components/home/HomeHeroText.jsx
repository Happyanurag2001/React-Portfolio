import React, { useEffect, useState } from 'react'

const Image = () => {
  const [isZoomed, setIsZoomed] = useState(false)

  const handleImageClick = (e) => {
    e.stopPropagation()
    setIsZoomed(true)
  }

  const handleClose = (e) => {
    e.stopPropagation()
    setIsZoomed(false)
  }

  return (
    <>
      <div 
        className="relative h-full w-full overflow-hidden cursor-pointer hover:scale-105 transition-transform duration-300"
        onClick={handleImageClick}
        style={{
          background: 'linear-gradient(135deg, rgb(17, 24, 39), rgb(0, 0, 0), rgb(17, 24, 39))'
        }}
      >
        <img
          src="/images/anurag_pic.jpeg"
          alt="Portfolio"
          className="h-full w-full object-cover object-top opacity-90"
        />
        <div 
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(circle, transparent, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.6))'
          }}
        ></div>
        
        <div 
          className="absolute inset-0 opacity-40 pointer-events-none"
          style={{
            background: 'radial-gradient(circle at 50% 40%, rgba(59, 130, 246, 0.15) 0%, transparent 50%)',
            animation: 'gentleGlow 12s ease-in-out infinite',
            mixBlendMode: 'screen'
          }}
        ></div>

        <style>{`
          @keyframes gentleGlow {
            0%, 100% {
              opacity: 0.3;
            }
            50% {
              opacity: 0.5;
            }
          }
        `}</style>
      </div>

      {isZoomed && (
        <div 
          className="fixed inset-0 flex items-center justify-center bg-black cursor-pointer"
          onClick={handleClose}
          style={{ 
            animation: 'fadeIn 0.3s ease-out',
            zIndex: 9999
          }}
        >
          <button 
            className="absolute top-8 right-8 text-white text-4xl font-light hover:text-gray-300 transition-colors"
            onClick={handleClose}
            style={{ zIndex: 10000 }}
          >
            ×
          </button>
          <div 
            className="relative"
            style={{ 
              animation: 'zoomIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
              zIndex: 9999
            }}
          >
            <img
              src="/images/anurag_pic.jpeg"
              alt="Portfolio Full View"
              className="max-h-screen max-w-full object-contain"
            />
          </div>
          <div 
            className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 text-sm"
            style={{ zIndex: 10000 }}
          >
            Click anywhere to close
          </div>

          <style>{`
            @keyframes fadeIn {
              from { opacity: 0; }
              to { opacity: 1; }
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
          `}</style>
        </div>
      )}
    </>
  )
}

const HomeHeroText = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2
      const y = (e.clientY / window.innerHeight - 0.5) * 2
      setMousePos({ x, y })
    }

    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <div className='relative'>
      {/* Animated Background Effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {/* Animated Grid */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'linear-gradient(rgba(59, 130, 246, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.3) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
            transform: `translate(${mousePos.x * 15}px, ${mousePos.y * 15}px)`,
            transition: 'transform 0.3s ease-out'
          }}
        ></div>

        {/* Floating Particles */}
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-blue-500/20"
            style={{
              width: Math.random() * 6 + 3 + 'px',
              height: Math.random() * 6 + 3 + 'px',
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              animation: `float ${Math.random() * 10 + 20}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
              filter: 'blur(2px)'
            }}
          ></div>
        ))}

        {/* Dynamic Spotlight */}
        <div 
          className="absolute inset-0"
          style={{
            background: `radial-gradient(circle at ${50 + mousePos.x * 25}% ${50 + mousePos.y * 25}%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)`,
            transition: 'background 0.5s ease-out'
          }}
        ></div>
      </div>

      {/* Original Content with Effects */}
      <div className='font-[Orbitron] mt-72 lg:mt-40 pt-5 text-center relative z-10'>
        <div 
          className='lg:text-[10.5vw] text-[13vw] justify-center flex items-center uppercase lg:leading-[8vw] leading-[10vw]'
          style={{
            transform: `translateY(${scrollY * 0.9}px)`,
            transition: 'transform 0.1s ease-out'
          }}
        >
          {['Δ', ' ', 'N', ' ', 'U', ' ', 'R', ' ', 'Δ', ' ', 'G'].map((char, i) => (
            <span
              key={i}
              className="inline-block transition-all duration-300 hover:text-red-700"
              style={{
                animation: `fadeInUp 0.6s ease-out ${i * 0.08}s both`,
                textShadow: '0 0 30px rgba(59, 130, 246, 0.4)',
                transform: `translateY(${Math.sin(scrollY * 0.01 + i) * 3}px)`
              }}
            >
              {char}
            </span>
          ))}
        </div>

        <div 
          className='lg:text-[6.5vw] text-[12vw] justify-center flex items-start uppercase lg:leading-[8vw] leading-[10vw]'
          style={{
            transform: `translateY(${scrollY * 0.1}px)`,
            transition: 'transform 0.1s ease-out'
          }}
        >
          <span
            className="transition-all duration-300 hover:text-red-700"
            style={{
              animation: 'fadeInUp 0.6s ease-out 0.4s both',
              textShadow: '0 0 30px rgba(59, 130, 246, 0.4)'
            }}
          >
            SΙΠGH
          </span>

          <div 
            className='h-[9.5vw] w-[16vw] rounded-full overflow-hidden relative'
            style={{
              transform: `translateY(${mousePos.y * 15}px) scale(${1 + Math.sin(scrollY * 0.005) * 0.05})`,
              transition: 'transform 0.3s ease-out',
              boxShadow: '0 0 50px rgba(59, 130, 246, 0.6), 0 0 100px rgba(59, 130, 246, 0.3)',
              animation: 'imagePulse 4s ease-in-out infinite'
            }}
          >
            <div 
              className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full"
              style={{ animation: 'rotate 12s linear infinite' }}
            ></div>
            <Image />
          </div>

          <span
            className="transition-all duration-300 hover:text-red-700"
            style={{
              animation: 'fadeInUp 0.6s ease-out 0.5s both',
              textShadow: '0 0 30px rgba(59, 130, 246, 0.4)'
            }}
          >
            KUSHWΔHΔ
          </span>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translate(0, 0);
          }
          33% {
            transform: translate(30px, -30px);
          }
          66% {
            transform: translate(-20px, 20px);
          }
        }

        @keyframes imagePulse {
          0%, 100% {
            filter: brightness(1) drop-shadow(0 0 20px rgba(59, 130, 246, 0.6));
          }
          50% {
            filter: brightness(1.15) drop-shadow(0 0 40px rgba(59, 130, 246, 0.8));
          }
        }

        @keyframes rotate {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes gentleGlow {
          0%, 100% {
            opacity: 0.3;
          }
          50% {
            opacity: 0.5;
          }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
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
      `}</style>
    </div>
  )
}

export default HomeHeroText