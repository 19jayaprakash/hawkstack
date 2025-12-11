"use client";
import React from "react";
import { ArrowRight, Mail, Phone,Github, Linkedin, Twitter, Instagram } from "lucide-react";


const FooterSection = () => {
  return (
    <section className="relative w-full min-h-screen mt-20 bg-[#0A0A0A] text-white flex flex-col items-center justify-center px-4 overflow-hidden select-none">

      <div className="absolute top-[48%] w-[420px] h-[180px] bg-[radial-gradient(circle,#5373FF_0%,transparent_70%)] opacity-40 blur-[90px]"></div>

      <div className="mb-6 px-5 py-1.5 bg-gradient-to-r from-[#5373FF] to-[#EE0000] bg-clip-text text-transparent font-semibold text-sm rounded-full border border-white/10 bg-white/5 backdrop-blur-sm shadow-inner shadow-white/10">
        Ready to Get{" "}
          Started?
      </div>

      <h1 className="text-4xl md:text-6xl font-bold text-center leading-tight mb-3">
        Secure Your Cloud Infrastructure
      </h1>

      <h2 className="text-4xl md:text-6xl font-extrabold text-center bg-gradient-to-r from-[#5373FF] to-[#EE0000] bg-clip-text text-transparent mb-6">
        Today
      </h2>

      <p className="text-gray-400 text-center max-w-xl mb-10 text-lg">
        Join industry leaders in building secure, AI-powered cloud infrastructure
      </p>

      <div className="flex flex-col sm:flex-row items-center gap-4 mb-24">

        <button className="group relative inline-flex items-center gap-2 px-8 py-4 rounded-lg text-white font-semibold text-lg 
          bg-gradient-to-r from-[#5373FF] to-[#4060DD] shadow-[0_0_40px_rgba(83,115,255,0.5)] transition-all duration-300 hover:-translate-y-1">
          Start Free Trial
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>

        <button className="inline-flex items-center gap-2 px-8 py-4 rounded-lg border border-white/20 text-white font-medium text-lg 
          bg-white/5 backdrop-blur-sm hover:bg-white/10 transition">
          <Mail className="w-5 h-5" />
          Contact Sales
        </button>
      </div>

      <div className="w-full border-t border-white/10"></div>

      <footer className="w-full max-w-7xl mx-auto py-16 px-4 grid grid-cols-1 md:grid-cols-4 gap-12 text-gray-400">

      <div className="space-y-3">
  <div className="flex items-center gap-3">
    <div className="w-12 h-12 rounded-xl bg-[#5373FF] flex items-center justify-center">
      <span className="font-bold text-white">H</span>
    </div>

    <span className="text-white font-semibold text-lg">
      HawkStack
    </span>
  </div>

  <p className="text-sm leading-relaxed text-gray-400 max-w-xs">
    Enterprise AI & Cloud Security Solutions for modern businesses
  </p>
</div>


        <div>
          <h4 className="text-white font-semibold mb-4">Product</h4>
          <ul className="space-y-2 text-sm">
            <li>Features</li>
            <li>Pricing</li>
            <li>Documentation</li>
            <li>API Reference</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Company</h4>
          <ul className="space-y-2 text-sm">
            <li>About Us</li>
            <li>Careers</li>
            <li>Blog</li>
            <li>Contact</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Legal</h4>
          <ul className="space-y-2 text-sm">
            <li>Privacy Policy</li>
            <li>Terms of Service</li>
            <li>Security</li>
            <li>Compliance</li>
          </ul>
        </div>

      </footer>
<div className="w-full border-t border-white/10 mt-6"></div>

<div className="flex items-center justify-between w-full max-w-7xl mx-auto py-6 px-4">

  <p className="text-gray-600 text-xs">
    © 2024 HawkStack × RedHat. All rights reserved.
  </p>

  <div className="flex items-center gap-6">
    <a href="#" className="text-[#5373FF] hover:text-white transition">
      <Linkedin className="w-5 h-5" />
    </a>

    <a href="#" className="text-[#5373FF] hover:text-white transition">
      <Twitter className="w-5 h-5" />
    </a>

    <a href="#" className="text-[#5373FF] hover:text-white transition">
      <Github className="w-5 h-5" />
    </a>
  </div>
</div>


    </section>
  );
};

export default FooterSection;
