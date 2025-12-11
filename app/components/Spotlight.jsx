"use client";
import React from "react";
import { Shield, Lock, Cloud } from "lucide-react";
import Image from "next/image";
import redhat from '../../public/spotlight/redhat.png'
import rhcsa from '../../public/spotlight/rhcsa.png'

export default function RHCSAHero() {
  return (
    <div className="min-h-screen  max-w-[1400px] mx-auto bg-black text-white font-['Poppins'] overflow-hidden">
      <nav className="flex items-center justify-between px-8 py-4 ">
        <div className="flex items-center gap-4">
          <div className="bg-white px-4 py-2 rounded-lg">
            <Image src={'/spotlight/logo.png'} height={100} width={100} alt="logo"/>
          </div>
          <div className="bg-white px-4 py-3.5 rounded-lg">
            <Image src={redhat.src} height={100} width={100} alt="logo"/>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <a
            href="#"
            className="text-gray-300 hover:text-white transition-colors"
          >
            Home
          </a>
          <a
            href="#"
            className="text-gray-300 hover:text-white transition-colors"
          >
            HawkStack's Approach
          </a>
          <a
            href="#"
            className="text-gray-300 hover:text-white transition-colors"
          >
            Red Hat Services
          </a>
          <a
            href="#"
            className="text-gray-300 hover:text-white transition-colors"
          >
            RHCSA Certification
          </a>
        </div>

        <div className="flex items-center gap-4">
          <button className="px-6 py-2 border border-gray-600 rounded-full hover:border-red-400 cursor-pointer transition-colors">
            Contact
          </button>
          <button className="px-6 py-2 bg-blue-600 rounded-full hover:bg-blue-700 transition-colors cursor-pointer hover:scale-y-105">
            Talk to Learning Team
          </button>
        </div>
      </nav>

      <div className="container mx-auto px-8 py-16 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 animate-fade-in">
          <div className="inline-block">
            <div className="flex items-center gap-2 px-4 py-2 bg-blue-900/30 border border-blue-800 rounded-full text-sm">
              <Shield className="w-4 h-4 text-blue-400" />
              <span className="text-blue-300">Red Hat Certified Training</span>
            </div>
          </div>

          <div>
            <h1 className="text-5xl md:text-5xl font-semibold leading-tight mb-4">
              <span className="bg-gradient-to-r from-[#5472FE] to-[#E90510] text-transparent bg-clip-text">
                RHCSA Certification &
              </span>
              <br />
              <span className="text-white">Enterprise Cloud Solutions</span>
            </h1>
            <p className="text-gray-400 text-[21px]">
              Master Red Hat Enterprise Linux and accelerate your career with
              industry-recognized certifications and hands-on cloud training.
            </p>
          </div>

          <div className="flex gap-4">
            <button className="px-8 py-3 rounded-2xl font-semibold bg-[#4F7DFE] text-white shadow-[0px_8px_30px_0px_rgba(79,125,254,0.7)] hover:shadow-[0px_8px_40px_0px_rgba(79,125,254,0.9)]  transition-all duration-300 hover:scale-105">
              Enroll for RHCSA / Training
            </button>

            <button className="px-8 py-3 border border-gray-600 rounded-2xl font-semibold hover:border-red-600 transition-colors">
              View Courses
            </button>
          </div>

          <div className="flex gap-20 pt-8">
            <div
              className="animate-slide-up"
              style={{ animationDelay: "0.2s" }}
            >
              <div className="text-4xl font-semibold bg-gradient-to-r from-[#5373FF] to-[#8EC5FF] text-transparent bg-clip-text">
                99.9%
              </div>
              <div className="text-gray-500 text-sm">Uptime SLA</div>
            </div>

            <div
              className="animate-slide-up"
              style={{ animationDelay: "0.4s" }}
            >
              <div className="text-4xl font-semibold bg-gradient-to-r from-[#EE0000] to-[#FFA2A2] text-transparent bg-clip-text">
                500K+
              </div>
              <div className="text-gray-500 text-sm">Threats Blocked</div>
            </div>

            <div
              className="animate-slide-up"
              style={{ animationDelay: "0.6s" }}
            >
              <div className="text-4xl font-semibold bg-gradient-to-r from-[#05DF72] to-[#B7FFDB] text-transparent bg-clip-text">
                24/7
              </div>
              <div className="text-gray-500 text-sm">Monitoring</div>
            </div>
          </div>
        </div>

        <div className="relative h-[600px] animate-fade-in-delayed">
          <div
            className="absolute -top-5 left-5 animate-left"
            style={{ animationDelay: "2s" }}
          >
            <Image
              src={"/spotlight/Cloud.png"}
              alt="cloud"
              height={400}
              width={250}
            />
          </div>

          <div className="flex w-full h-full justify-center items-start">
            <Image
              src={"/spotlight/3d.png"}
              alt="3d"
              width={450}
              height={500}
            />
          </div>

          <div className="absolute bottom-10 left-10 animate-float">
            <Image
              src={rhcsa.src}
              alt="redhat"
              width={200}
              height={500}
            />
          </div>

          <div
            className="absolute bottom-20 right-20 rounded-lg p-4 animate-float"
            style={{ animationDelay: "1.5s" }}
          >
            <Image
              src={"/spotlight/res.png"}
              alt="res"
              width={200}
              height={200}
            />
          </div>

          <div className="absolute top-32 right-0  rounded-full px-4 py-2 animate-float-delayed">
            <Image
              src={"/spotlight/status.png"}
              alt="status"
              height={300}
              width={250}
            />
          </div>
        </div>
      </div>

      <style jsx>{`
        @import url("https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=swap");

        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        @keyframes left {
          0%,
          100% {
            transform: translateX(0px);
          }
          50% {
            transform: translateX(20px);
          }
        }

        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes pulse-slow {
          0%,
          100% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.05);
          }
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }

        .animate-fade-in-delayed {
          animation: fade-in 1s ease-out 0.3s backwards;
        }

        .animate-slide-up {
          animation: slide-up 0.8s ease-out backwards;
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        .animate-left {
          animation: left 3s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float 3s ease-in-out infinite 1s;
        }

        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }

        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
