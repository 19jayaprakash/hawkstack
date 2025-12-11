"use client";
import React from "react";
import Image from "next/image";
import { Star, Quote, ArrowRight } from "lucide-react";

const TestimonialsSection = () => {
  return (
    <section className="relative w-full min-h-screen bg-white/10 text-white overflow-hidden py-24 px-4 font-poppins">
          <div className="absolute top-0 right-0 w-[700px] h-[500px] pointer-events-none">
        <Image src={'/spotlight/redball.png'} alt="gradient" fill className="object-cover" />
       </div>

       <div className="absolute bottom-0 left-0 w-[800px] h-[800px] pointer-events-none">
          <Image src={'/spotlight/blueball.png'} alt="gradient" fill className="object-cover" />
       </div>


      <div className="relative z-10 max-w-7xl mx-auto flex flex-col items-center">

        {/* Heading */}
        <div className="mb-16 text-center space-y-6">
          <div className="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm">
            <span className="text-sm font-medium bg-gradient-to-r from-red-400 to-indigo-400 bg-clip-text text-transparent">
              Client Success Stories
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl tracking-tight">
            Client Testimonials
          </h1>

          <p className="text-gray-400 text-lg md:text-xl font-light">
            Real results from enterprise leaders who trust HawkStack
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 w-full max-w-5xl mb-24">
          <div className="group relative bg-white/10 rounded-2xl border border-white/10 p-8 hover:border-red-500/40 transition-all duration-300 overflow-hidden">

            <div className="absolute top-[-40px] right-[-40px] w-[200px] h-[200px] pointer-events-none">
              <Image
                src="/spotlight/redball.png"
                alt="red gradient"
                fill
                className="object-contain"
              />
            </div>

            <div className="relative z-10 space-y-6">
              <div className="flex flex-col gap-4">
                <div className="w-12 h-12 bg-red-600 rounded-xl flex items-center justify-center shadow-lg shadow-red-900/30">
                  <Quote className="text-white w-6 h-6" />
                </div>

                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-red-500 fill-red-500" />
                  ))}
                </div>
              </div>

              <blockquote className="text-lg md:text-xl leading-relaxed text-gray-200">
                “HawkStack delivered exceptional results in our cloud migration
                project. Their Red Hat expertise was invaluable.”
              </blockquote>

              <div className="pt-4 flex items-end justify-between">
                <div className="space-y-3">
                  <span className="inline-block px-3 py-1 bg-red-600 text-white text-xs font-bold rounded">
                    Kyndryl
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-white">
                      Technology Director
                    </div>
                    <div className="text-xs text-gray-500">
                      Global Technology Services
                    </div>
                  </div>
                </div>

                <div className="w-1.5 h-1.5 rounded-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.8)]"></div>
              </div>
            </div>
          </div>

          <div className="group relative bg-white/10 rounded-2xl border border-white/10 p-8 hover:border-blue-500/40 transition-all duration-300 overflow-hidden">

           <div className="absolute top-0 right-2 w-32 h-28 rounded-full pointer-events-none blur-3xl opacity-70"
     style={{
       background: "linear-gradient(135deg, #5373FF 0%, #4060DD 100%)"
     }}>
</div>

            <div className="relative z-10 space-y-6">
              <div className="flex flex-col gap-4">
                <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-900/30">
                  <Quote className="text-white w-6 h-6" />
                </div>

                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-red-500 fill-red-500" />
                  ))}
                </div>
              </div>

              <blockquote className="text-lg md:text-xl leading-relaxed text-gray-200">
                “Professional team with deep technical knowledge. They helped us
                modernize our infrastructure with confidence.”
              </blockquote>

              <div className="pt-4 flex items-end justify-between">
                <div className="space-y-3">
                  <span className="inline-block px-3 py-1 bg-indigo-600 text-white text-xs font-bold rounded">
                    HCL
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-white">
                      IT Operations Manager
                    </div>
                    <div className="text-xs text-gray-500">
                      Enterprise Infrastructure
                    </div>
                  </div>
                </div>

                <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.8)]"></div>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full max-w-4xl relative">
          <div className="relative overflow-hidden rounded-3xl bg-white/10 border border-white/10 p-12 md:p-16 text-center">

            <div className="relative z-10 space-y-8">
              <div className="space-y-4">
                <h2 className="text-3xl md:text-4xl font-semibold text-white">
                  Ready to transform your infrastructure?
                </h2>
                <p className="text-gray-400">
                  Join the ranks of successful enterprises powered by HawkStack
                </p>
              </div>

              <button className="group relative inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-red-600 to-indigo-600 rounded-xl text-white font-semibold text-lg hover:shadow-[0_0_20px_rgba(220,38,38,0.5)] transition-all duration-300 hover:-translate-y-1">
                Get Started with HawkStack
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center text-xs text-gray-600">
          Trusted by Fortune 500 companies worldwide
        </div>

      </div>
    </section>
  );
};

export default TestimonialsSection;
