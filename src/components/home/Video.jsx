import React, { useEffect, useRef } from 'react';

const Video = () => {
  const audioRef = useRef(null);

  useEffect(() => {
    // Try to play audio automatically (may fail due to browser policy)
    const playAudio = () => {
      if (audioRef.current) {
        audioRef.current.play().catch(() => {
          console.log("Autoplay blocked. Waiting for user interaction...");
        });
      }
    };

    playAudio();

    // Enable play on first click anywhere
    const playOnClick = () => {
      if (audioRef.current) {
        audioRef.current.play();
      }
      window.removeEventListener('click', playOnClick);
    };

    window.addEventListener('click', playOnClick);
  }, []);

  return (
    <div className='h-full w-full'>
      <video className='h-full w-full object-cover' autoPlay loop muted src="../../../public/video4.mp4"></video>
      
      <audio ref={audioRef} src="../../../public/audio.mp3"></audio>
    </div>
  );
};

export default Video;





// import React from 'react'

// const Video = () => {
//   return (
//     <div className='h-full w-full'>
//         <video className='h-full w-full object-cover' autoPlay loop muted src="../../../public/video2.mp4"></video>
        
//     </div>
//   )
// }

// export default Video