'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Users, FileText, GraduationCap, Check } from 'lucide-react';

const TABS = [
  { id: 'skills', label: 'Skills', icon: BookOpen, colorTheme: 'red' },
  { id: 'audience', label: 'Audience', icon: Users, colorTheme: 'blue' },
  { id: 'exams', label: 'Exams', icon: FileText, colorTheme: 'green' },
  { id: 'training', label: 'Training', icon: GraduationCap, colorTheme: 'training' },
];

const CONTENT_DATA = {
  skills: [
    { title: 'Essential Tools', desc: 'Command-line environments & file management' },
    { title: 'Shell Scripts', desc: 'Automate tasks with bash scripting' },
    { title: 'System Operations', desc: 'Booting, processes, services, VMs' },
    { title: 'Storage Management', desc: 'Partitions, LVM, and file systems' },
    { title: 'Security', desc: 'Firewall & SELinux configuration' },
    { title: 'Containers', desc: 'Basic container management' },
  ],
  audience: [
    { title: 'System Administrators', desc: 'Managing enterprise Linux systems' },
    { title: 'Linux Administrators', desc: 'Validating core competencies' },
    { title: 'DevOps Engineers', desc: 'Foundation for automation pipelines' },
    { title: 'IT Professionals', desc: 'Career advancement opportunity' },
    { title: 'Cloud Engineers', desc: 'Infrastructure management skills' },
    { title: 'Tech Support', desc: 'Enhanced troubleshooting abilities' },
  ],
  exams: [
    { title: 'Exam Code', desc: 'EX200 - RHCSA Exam' },
    { title: 'Duration', desc: '3 hours performance-based' },
    { title: 'Passing Score', desc: '210 out of 300 points' },
    { title: 'Prerequisites', desc: 'None required (training recommended)' },
    { title: 'Validity', desc: '3 years from certification date' },
    { title: 'Remote Option', desc: 'Available via Red Hat Remote Exams' },
  ],
  training: [
    { title: 'RHEL Courses', desc: 'Comprehensive training programs' },
    { title: 'Hands-on Labs', desc: 'Practical skill development' },
    { title: 'Virtual Classes', desc: 'Flexible learning options' },
    { title: 'Self-paced', desc: 'Learn at your own speed' },
    { title: 'Instructor-led', desc: 'Expert guidance available' },
    { title: 'Practice Exams', desc: 'Test readiness assessments' },
  ],
};

const THEMES = {
  red: {
    activeBg: 'bg-gradient-to-b from-[#EE0000] to-[#b30000]',
    shadow: 'shadow-red-500/30',
    iconGradient: 'from-[#EE0000] to-[#b30000]',
    underlineGradient: 'from-[#EE0000] to-[#5373FF]',
  },
  blue: {
    activeBg: 'bg-gradient-to-b from-[#5373FF] to-[#2d4eff]',
    shadow: 'shadow-blue-500/30',
    iconGradient: 'from-[#5373FF] to-[#2d4eff]',
    underlineGradient: 'from-[#5373FF] to-[#2d4eff]',
  },
  green: {
    activeBg: 'bg-gradient-to-b from-[#2F5D48] to-[#1a3d2e]',
    shadow: 'shadow-emerald-900/30',
    iconGradient: 'from-[#2F5D48] to-[#1a3d2e]',
    underlineGradient: 'from-[#2F5D48] to-[#1a3d2e]',
  },
  training: {
    activeBg: 'bg-gradient-to-b from-[#EE0000] to-[#5373FF]',
    shadow: 'shadow-purple-500/30',
    iconGradient: 'from-[#EE0000] to-[#5373FF]',
    underlineGradient: 'from-[#EE0000] to-[#5373FF]',
  },
};

const CertificationTabs = () => {
  const [activeTab, setActiveTab] = useState('skills');

  const currentTheme = THEMES[TABS.find((t) => t.id === activeTab)?.colorTheme || 'red'];

  return (
    <section className="w-full min-h-screen bg-white py-20 px-4 font-sans">
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-4xl md:text-5xl text-slate-800 tracking-tight">
            Certification Details
          </h2>
          <p className="text-slate-500 text-lg">
            Everything you need to know about RHCSA certification
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            const theme = THEMES[tab.colorTheme];
            
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  relative px-8 py-3 cursor-pointer rounded-xl flex items-center gap-2 transition-all duration-300
                  ${isActive 
                    ? `${theme.activeBg} text-white shadow-lg ${theme.shadow} scale-105` 
                    : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                  }
                `}
              >
                <tab.icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-gray-500'}`} />
                <span className="font-medium text-sm md:text-base">{tab.label}</span>
              </button>
            );
          })}
        </div>
        <div className="w-full max-w-6xl mx-auto min-h-[400px] shadow-2xl rounded-2xl p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
            >
              {CONTENT_DATA[activeTab].map((item, index) => (
                <div 
                  key={index} 
                  className="group relative flex flex-col items-start bg-white rounded-2xl p-6 border transition-all duration-300 hover:shadow-xl hover:shadow-gray-200/50 overflow-hidden"
                >

                  <div className={`absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r ${currentTheme.underlineGradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`}></div>

                  <div className={`
                    w-10 h-10 rounded-xl mb-4 flex items-center justify-center shadow-md
                    bg-gradient-to-b ${currentTheme.iconGradient}
                  `}>
                    <Check className="w-5 h-5 text-white" strokeWidth={3} />
                  </div>
                  
                  {/* Text Content */}
                  <h3 className="text-lg font-medium text-slate-800 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-500 font-medium leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};

export default CertificationTabs;