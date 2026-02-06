import React from 'react';
import { Landmark, BarChart3, Shield, Smartphone } from 'lucide-react';

const Services = () => {
  const serviceData = [
    {
      icon: <Landmark size={32} />,
      title: "Online Banking",
      desc: "Manage your accounts 24/7 with our secure digital platform. Transfer funds and pay bills in seconds."
    },
    {
      icon: <BarChart3 size={32} />,
      title: "Investment Tools",
      desc: "Grow your wealth with expert AI-driven insights and real-time market tracking at your fingertips."
    },
    {
      icon: <Shield size={32} />,
      title: "Security First",
      desc: "Experience peace of mind with military-grade encryption and multi-factor biometric authentication."
    },
    {
      icon: <Smartphone size={32} />,
      title: "Mobile App",
      desc: "Bank on the go with our top-rated intuitive app. Available for both iOS and Android devices."
    }
  ];

  return (
    <section id="services" className="py-24 px-8 md:px-20 bg-[#F5F5F5] dark:bg-gray-900">
      <div className="text-center mb-16">
        <h2 className="font-['Montserrat'] text-4xl font-bold mb-4 text-gray-900 dark:text-white">
          Our Premium Services
        </h2>
        <div className="h-1 w-20 bg-[#1565C0] mx-auto"></div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {serviceData.map((service, i) => (
            <div
            key={i}
            className="feature-card bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-sm border border-transparent hover:border-[#1565C0] hover:-translate-y-3 transition-all duration-300 group cursor-pointer focus:outline-2 focus:outline-blue-500"
          >
            <div className="text-[#1565C0] mb-6 transform group-hover:scale-110 transition-transform">
              {React.cloneElement(service.icon, { size: 48 })}
            </div>
            <h3 className="font-['Montserrat'] text-xl font-bold mb-3 text-gray-900 dark:text-white">
              {service.title}
            </h3>
            <p className="text-[#616161] dark:text-gray-300 leading-relaxed">{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;