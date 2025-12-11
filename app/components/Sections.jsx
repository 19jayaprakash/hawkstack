// 'use client';

// import React from 'react';
// import Image from 'next/image';
// import { 
//   Medal, 
//   CheckCircle2, 
//   Network, 
//   Rocket, 
//   Target, 
//   Share2, 
//   Layers, 
//   ShieldCheck, 
//   Cpu 
// } from 'lucide-react';

// const HawkStackSections = () => {
//   return (
//     <div className="font-sans">
      
//       <section className="relative bg-[#05050a] text-white py-24 px-4 text-center overflow-hidden">
//         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#EE0000]/10 blur-[120px] rounded-full pointer-events-none"></div>

//         <div className="relative z-10 max-w-5xl mx-auto">
//           <div className="flex justify-center mb-8">
//             <div className="w-16 h-16 rounded-2xl bg-gradient-to-b from-[#EE0000] to-[#b30000] flex items-center justify-center shadow-[0_0_30px_rgba(238,0,0,0.4)]">
//               <Medal className="w-8 h-8 text-white fill-white/20" />
//             </div>
//           </div>

//           <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight leading-tight">
//             <span className="bg-gradient-to-r from-[#EE0000] via-[#ff4d6d] to-[#5373FF] bg-clip-text text-transparent">
//               Red Hat Certified System
//             </span>
//             <br />
//             Administrator (RHCSA®)
//           </h2>

//           <p className="text-gray-400 max-w-3xl mx-auto mb-16 text-lg md:text-xl font-light leading-relaxed">
//             An IT professional who can perform core system administration on Red Hat Enterprise
//             Linux. Credential earned after passing RHCSA Exam (EX200).
//           </p>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
//             {[
//               { text: 'Performance-Based Exam', icon: CheckCircle2 },
//               { text: 'Industry Recognized', icon: CheckCircle2 },
//               { text: 'Career Advancement', icon: CheckCircle2 }
//             ].map((item, index) => (
//               <div key={index} className="group bg-[#121212] rounded-xl p-8 flex flex-col items-center justify-center border border-white/5 hover:border-[#EE0000]/30 transition-all duration-300 hover:bg-white/[0.02]">
//                 <item.icon className="w-8 h-8 mb-4 text-[#EE0000] group-hover:scale-110 transition-transform duration-300" />
//                 <span className="font-medium text-gray-200">{item.text}</span>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* <section className="bg-white text-center py-24 px-4 relative">
//         <div className="max-w-7xl mx-auto">
//           <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-gray-900 tracking-tight">
//             <span className="bg-gradient-to-r from-[#5373FF] via-[#a855f7] to-[#EE0000] bg-clip-text text-transparent">
//               HawkStack's
//             </span>{' '}
//             Approach
//           </h2>

//           <p className="text-gray-500 max-w-4xl mx-auto mb-20 text-lg md:text-xl leading-relaxed">
//             HawkStack Technologies accelerates digital evolution with DevOps, Cloud, Automation, and Security
//             expertise—driving innovation and faster time-to-market.
//           </p>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
//             <div className="group bg-white rounded-[2rem] p-10 shadow-[0_8px_40px_rgba(0,0,0,0.06)] border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
//               <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-8 bg-[#EE0000] shadow-lg shadow-red-200">
//                 <Network className="w-7 h-7 text-white" />
//               </div>
//               <h3 className="text-2xl font-bold mb-3 text-gray-900">Logic's Framework</h3>
//               <p className="text-gray-500 font-medium text-sm leading-relaxed">Precision-engineered structures & analytics</p>
//             </div>

//             <div className="group bg-white rounded-[2rem] p-10 shadow-[0_8px_40px_rgba(0,0,0,0.06)] border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
//               <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-8 bg-[#5373FF] shadow-lg shadow-blue-200">
//                 <Rocket className="w-7 h-7 text-white fill-white/20" />
//               </div>
//               <h3 className="text-2xl font-bold mb-3 text-gray-900">Innovation's Leap</h3>
//               <p className="text-gray-500 font-medium text-sm leading-relaxed">Data-driven, agile methodologies</p>
//             </div>

//             <div className="group bg-white rounded-[2rem] p-10 shadow-[0_8px_40px_rgba(0,0,0,0.06)] border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
//               <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-8 bg-[#2F5D48] shadow-lg shadow-emerald-100">
//                 <Target className="w-7 h-7 text-white" />
//               </div>
//               <h3 className="text-2xl font-bold mb-3 text-gray-900">Insight's Depth</h3>
//               <p className="text-gray-500 font-medium text-sm leading-relaxed">Predictive modeling & deep analytics</p>
//             </div>
//           </div>
//         </div>
//       </section> */}
//     </div>
//   );
// };

// export default HawkStackSections;






'use client';

import React from 'react';
import { Medal, CheckCircle2, Award } from 'lucide-react';

const HeroSection = () => {
  const cards = [
    { 
      text: 'Performance-Based Exam', 
      color: '#EE0000', 
      shadow: 'rgba(238,0,0,0.8)'
    },
    { 
      text: 'Industry Recognized', 
      color: '#5373FF', 
      shadow: 'rgba(83,115,255,0.8)'
    },
    { 
      text: 'Career Advancement', 
      color: '#10b981', 
      shadow: 'rgba(16,185,129,0.8)'
    }
  ];

  return (
    <section className="relative min-h-[80vh] flex items-center py-24 px-4 text-center overflow-hidden bg-[#02040a]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#0d1224] via-[#050710] to-[#02040a] pointer-events-none"></div>
      
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-r from-[#EE0000]/20 via-[#5373FF]/15 to-transparent blur-[150px] rounded-full pointer-events-none mix-blend-screen"></div>


      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="flex justify-center mb-10">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-b from-[#EE0000] to-[#5373FF] flex items-center justify-center shadow-[0_0_60px_rgba(238,0,0,0.6)]">
            <Award className="w-10 h-10 text-white" strokeWidth={1.5} />
          </div>
        </div>
        <h1 className="text-5xl md:text-6xl font-semibold mb-6 tracking-tight leading-tight text-white">
         <span className="bg-gradient-to-r from-[#5373FF] to-[#EE0000] bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(238,0,0,0.4)]">
            Red Hat Certified System
          </span>
          <br />
          Administrator (RHCSA®)
        </h1>

        <p className="text-gray-300 max-w-3xl mx-auto mb-20 text-lg md:text-xl font-light leading-relaxed">
          An IT professional who can perform core system administration on Red Hat Enterprise
          Linux. Credential earned after passing RHCSA Exam (EX200).
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {cards.map((item, index) => (
            <div 
              key={index} 
              className="group relative bg-white/[0.03] border border-white/[0.08] backdrop-blur-md rounded-2xl p-10 flex flex-col items-center justify-center transition-all duration-300 hover:bg-white/[0.06] hover:border-white/[0.15] hover:-translate-y-1"
            >
              <CheckCircle2 
                className="w-10 h-10 mb-6 transition-transform duration-300 group-hover:scale-110" 
                style={{ 
                  color: item.color,
                  filter: `drop-shadow(0 0 12px ${item.shadow})`
                }} 
                strokeWidth={1.5}
              />
              <span className="font-medium text-gray-200 text-lg tracking-wide">{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;