import React from 'react';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/blur.css';
import { Shield, Lock, Activity } from 'lucide-react';

const Security = () => {
  return (
    <section id="about" className="py-32 bg-white dark:bg-gray-900 overflow-hidden">
      <div className="container mx-auto px-6 md:px-20 flex flex-col md:flex-row items-center gap-16">

        <div className="md:w-1/2 security-text space-y-8">
          <h2 className="font-['Montserrat'] text-4xl md:text-5xl font-bold text-[#424242] dark:text-white leading-tight">
            Your Security is <br /> <span className="text-[#1565C0]">Our Top Priority</span>
          </h2>
          <p className="text-[#616161] dark:text-gray-300 text-lg leading-relaxed">
            We employ multi-layered encryption protocols and real-time biometric verification to ensure your wealth stays under your control.
          </p>

          <div className="grid gap-6">
            {[
              { icon: <Lock />, title: "256-bit AES Encryption", d: "Bank-grade data protection." },
              { icon: <Activity />, title: "Fraud Monitoring", d: "AI-powered threat detection." }
            ].map((item, i) => (
              <div key={i} className="flex gap-4 p-4 rounded-2xl border border-gray-100 dark:border-gray-700 hover:border-blue-100 dark:hover:border-blue-400 transition-colors">
                <div className="text-[#1565C0] bg-blue-50 dark:bg-blue-900/20 p-3 rounded-xl h-fit">{item.icon}</div>
                <div>
                  <h4 className="font-bold text-[#424242] dark:text-white">{item.title}</h4>
                  <p className="text-sm text-[#616161] dark:text-gray-300">{item.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="md:w-1/2 security-image relative flex justify-center">
          {/* Infographic Card */}
          <div className="relative z-10 bg-white dark:bg-gray-800 p-8 rounded-[40px] shadow-2xl border border-gray-50 dark:border-gray-700 max-w-sm w-full">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white">
                  <Shield size={20} />
                </div>
                <span className="font-bold text-gray-800 dark:text-white">System Secure</span>
              </div>
              <div className="h-2 w-12 bg-green-100 dark:bg-green-800 rounded-full overflow-hidden">
                <div className="h-full bg-green-500 w-3/4 animate-pulse"></div>
              </div>
            </div>
            <LazyLoadImage
              src="https://img.freepik.com/free-vector/biometric-authentication-concept_23-2148529267.jpg"
              alt="Biometric authentication and security features illustration"
              className="rounded-2xl"
              effect="blur"
            />
          </div>
          {/* Decorative Blob */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-100 dark:bg-blue-900/20 rounded-full blur-[80px] -z-10"></div>
        </div>

      </div>
    </section>
  );
};

export default Security;