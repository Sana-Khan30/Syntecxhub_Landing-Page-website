import React from 'react';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/blur.css';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-[90vh] md:min-h-screen flex items-center overflow-hidden bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6 md:px-20 grid md:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <div className="z-10 text-center md:text-left">
          <div className="hero-tag inline-flex items-center gap-2 bg-[#1565C0]/10 dark:bg-[#1565C0]/20 text-[#1565C0] px-4 py-2 rounded-full text-xs font-bold tracking-widest uppercase mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#1565C0] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#1565C0]"></span>
            </span>
            The Future of Wealth
          </div>
          <h1 className="hero-title font-montserrat text-5xl md:text-7xl font-extrabold leading-[1.1] mb-6 text-[#424242] dark:text-white">
            Secure Banking <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-[#1565C0] to-[#42A5F5]">
              for Your Future
            </span>
          </h1>
          <p className="hero-p text-lg text-[#616161] dark:text-gray-300 mb-10 max-w-lg mx-auto md:mx-0 leading-relaxed">
            Experience hassle-free online banking with military-grade security and
            AI-driven personalized insights tailored for your financial growth.
          </p>
          <div className="hero-btns flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button className="px-10 py-4 bg-[#1565C0] text-white rounded-2xl font-bold shadow-[0_20px_40px_-10px_rgba(21,101,192,0.3)] hover:scale-105 transition-all duration-300 active:scale-95 focus:outline-2 focus:outline-blue-500" aria-label="Sign up for a new banking account">
              Open Account
            </button>
            <button className="px-10 py-4 font-bold text-[#1565C0] hover:bg-white dark:hover:bg-gray-800 rounded-2xl transition-all duration-300 border border-transparent hover:border-gray-100 dark:hover:border-gray-700 focus:outline-2 focus:outline-blue-500" aria-label="Learn more about our banking services">
              Learn More &rarr;
            </button>
          </div>
        </div>

        {/* Right Content - Advanced Visuals */}
        <div className="hero-img relative flex justify-center items-center">
          <div className="absolute w-[120%] h-[120%] bg-linear-to-tr from-[#B3E5FC] dark:from-blue-900/20 to-transparent rounded-full blur-[120px] opacity-40 -z-10 animate-pulse" />
          <LazyLoadImage
            src="https://img.freepik.com/free-vector/digital-lifestyle-concept-illustration_114360-7327.jpg"
            alt="A secure banking app interface illustration showing digital lifestyle concepts"
            className="w-full max-w-137.5 drop-shadow-[0_35px_60px_rgba(0,0,0,0.1)] transition-transform duration-700 hover:rotate-2"
            effect="blur"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;