import React from 'react';

const Banner: React.FC = () => {
  return (
  <>
  <div className="relative w-full h-[90vh] md:h-[100vh] overflow-hidden">
      <video
        className="absolute top-0 left-0 w-full h-full object-cover"
        src="https://videos.pexels.com/video-files/2568381/2568381-uhd_3840_2160_24fps.mp4"
        autoPlay
        loop
        muted
        playsInline 
      />

      <div className="absolute top-0 left-0 w-full h-full bg-black/60 z-10"></div>

      <div className="relative z-20 w-full h-full flex flex-col justify-center items-center text-center px-4">
        
        <div className="max-w-4xl mx-auto md:mt-[-50px]"> 
          <h1 className="text-4xl md:text-6xl font-extrabold uppercase leading-tight tracking-wide drop-shadow-lg">
            <span className="text-red-600 md:text-6xl text-2xl ">Y</span>
            <span className="text-white   md:text-6xl text-2xl">4</span>
            <span className="text-yellow-400 md:text-6xl text-2xl">U</span>
            <span className="text-blue-500 md:text-6xl text-2xl"> Ultimate</span>
            <br />
            <span className="text-white md:text-6xl text-2xl md:mt-1 mt-0">Industrial Skill</span>
            <br />
            <span className="text-white md:text-6xl text-2xl md:mt-1 mt-0">Training Solutions</span>
            <br />
            <span className="text-blue-500 md:text-6xl text-2xl md:mt-1 mt-0">Pvt Ltd</span>
          </h1>

          <p className="mt-6 text-lg md:text-xl text-gray-200 font-medium max-w-2xl mx-auto">
            Bridging talent gaps with practical industrial skills to get you job-ready.
          </p>
          <button className="mt-8 px-8 py-3 bg-white text-blue-900 font-bold rounded-full hover:bg-blue-50 transition-colors duration-300 shadow-lg hover:scale-105 transform">
            Get Started
          </button>
        </div>
        
      </div>
    </div></>
  )
};

export default Banner;