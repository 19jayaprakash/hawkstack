'use client'
import React from 'react';
import Image from 'next/image';
import { BookOpen, Users, Lightbulb, Trophy } from 'lucide-react';

const TrainingSection = () => {
  return (
    <section className="w-full py-16 md:py-24 bg-white font-sans overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          <div className="relative">
            
            <div className="absolute -top-12 -left-12 w-48 h-48 bg-indigo-50 rounded-[2.5rem] -z-10"></div>
            
            <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-red-50 rounded-[2.5rem] -z-10"></div>

            <div className="relative rounded-2xl overflow-hidden shadow-lg z-10">
              <Image
                src={'/training/training.jpg'} 
                alt="Corporate training session" 
                height={400}
                width={800}
                className="object-cover w-full h-auto"
              />
            </div>

            <div className="absolute -bottom-6 -right-4 md:-right-10 z-20 bg-white p-4 md:p-5 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] flex items-center gap-4 animate-fade-in-up">
              <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center shadow-md shadow-red-200">
                <Trophy className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900 leading-none">98%</div>
                <div className="text-xs text-gray-500 font-medium mt-1">Pass Rate</div>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 text-sm font-semibold">
              <BookOpen className="w-4 h-4" />
              <span>About Our Training</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-[1.15]">
              Hands-On <span className="bg-gradient-to-b from-[#5373FF] via-[#5373FF] to-[#e59a9a] bg-clip-text text-transparent">Enterprise</span> <br />
              <span className="text-[#be185d]">Training</span> for Real-World Success
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed">
              Our expert instructors bring years of enterprise experience to deliver 
              comprehensive Red Hat training. From foundational Linux skills to 
              advanced cloud architecture, we prepare you for industry certification 
              and career advancement.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 shrink-0 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">Expert Mentors</h3>
                  <p className="text-sm text-gray-500 mt-1 leading-snug">
                    Industry veterans guide your learning journey
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 shrink-0 rounded-xl bg-red-50 flex items-center justify-center text-red-500">
                  <Lightbulb className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">Practical Labs</h3>
                  <p className="text-sm text-gray-500 mt-1 leading-snug">
                    Real cloud environments for hands-on practice
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-8 py-3.5 rounded-lg transition-colors shadow-lg shadow-blue-600/20">
                Explore Programs
              </button>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default TrainingSection;