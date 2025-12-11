'use client'
import React from 'react';
import { Box, Server, Brain, Share2 } from 'lucide-react';

const RedHatServices = () => {
  const services = [
    {
      title: 'Red Hat OpenShift',
      description: 'Build & deploy at scale',
      icon: <Box className="w-6 h-6 text-white" />,
      iconBg: 'bg-[#EE0000]', // Red from image
      glow: 'from-[#EE0000]/20',
    },
    {
      title: 'Red Hat Enterprise Linux',
      description: 'Flexible, reliable platform',
      icon: <Server className="w-6 h-6 text-white" />,
      iconBg: 'bg-[#5373FF]', // Blue from image
      glow: 'from-[#5373FF]/20',
    },
    {
      title: 'Red Hat AI',
      description: 'Deliver AI value with your own data',
      icon: <Brain className="w-6 h-6 text-white" />,
      iconBg: 'bg-green-600', // Approximate green
      glow: 'from-green-600/20',
    },
    {
      title: 'Red Hat Ansible Automation Platform',
      description: 'Enterprise automation',
      icon: <Share2 className="w-6 h-6 text-white" />,
      iconBg: 'bg-gradient-to-br from-[#EE0000] to-[#5373FF]', // Red to Blue gradient
      glow: 'from-[#EE0000]/20',
    },
  ];

  return (
    <section className="relative w-full py-24 bg-[#292929] overflow-hidden font-sans">
      {/* Background Gradients */}
    {/* Background Gradients */}
<div className="absolute top-0 left-1/4 w-[500px] h-[500px] pointer-events-none">
  <div className="w-full h-full bg-[radial-gradient(circle,_#EE0000_0%,_transparent_70%)] opacity-40 blur-[120px]" />
</div>

<div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] pointer-events-none">
  <div className="w-full h-full bg-[radial-gradient(circle,_#5373FF_0%,_transparent_70%)] opacity-40 blur-[120px]" />
</div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl  text-white text-center mb-16">
          Explore Red Hat Services
        </h2>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-all duration-300 overflow-hidden backdrop-blur-sm"
            >
              {/* Internal Card Glow */}
              <div className={`absolute -top-10 -left-10 w-32 h-32 bg-gradient-to-br ${service.glow} to-transparent blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />
              
              <div className="relative z-10">
                {/* Icon */}
                <div className={`w-12 h-12 ${service.iconBg} rounded-xl flex items-center justify-center mb-6 shadow-lg`}>
                  {service.icon}
                </div>

                {/* Content */}
                <h3 className="text-xl  text-white mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RedHatServices;