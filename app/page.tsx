"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import ContactForm from "@/components/ContactForm";

import Navbar from "@/components/Navbar";

// Register ScrollTrigger
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Hero Animation
    gsap.from(".hero-text > *", {
      y: 30,
      opacity: 0,
      duration: 1,
      stagger: 0.15,
      ease: "power3.out",
    });

    gsap.from(".hero-image", {
      scale: 0.9,
      opacity: 0,
      duration: 1.5,
      ease: "power3.out",
    });

    // Animate sections on scroll
    const sections = document.querySelectorAll(".animate-section");
    sections.forEach((section) => {
      gsap.from(section, {
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      });
    });
  }, { scope: containerRef });

  return (
    <div ref={containerRef}>
      <Navbar />

      {/* Main Content */}
      <main className="flex-grow w-full max-w-[1200px] mx-auto px-6 md:px-12 lg:px-20 py-16 md:py-24 flex flex-col gap-16 md:gap-24 overflow-hidden">
        {/* Hero Section */}
        <section
          className="relative flex flex-col-reverse md:flex-row items-center justify-between gap-12 md:gap-16 min-h-[calc(100vh-120px)] pt-12 md:pt-0"
          id="hero"
        >
          {/* Background Glow */}
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 -translate-x-1/2 w-72 h-72 md:w-96 md:h-96 bg-primary-container/20 rounded-full blur-[80px] md:blur-[100px] -z-10 pointer-events-none"></div>
          <div className="hero-text flex-1 flex flex-col gap-4 z-10 w-full text-center md:text-left items-center md:items-start">
            <p className="font-inter text-xs font-semibold leading-none tracking-[0.1em] text-primary uppercase">
              B.Tech CSE Student
            </p>
            <h1 className="font-space-grotesk text-5xl md:text-6xl lg:text-[64px] font-bold leading-[1.1] tracking-[-0.02em] text-on-surface">
              Aman Raj Raw
            </h1>
            <h2 className="font-space-grotesk text-2xl md:text-3xl lg:text-[32px] font-semibold leading-[1.3] text-on-surface-variant max-w-2xl">
              Full Stack Developer | AI Enthusiast
            </h2>
            <p className="font-inter text-base md:text-lg leading-[1.6] text-on-surface-variant max-w-2xl mt-4">
              Building AI-powered solutions and scalable web applications.
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-8">
              <a
                className="px-6 md:px-8 py-3 md:py-4 rounded-full bg-gradient-to-r from-blue-600 to-primary-container text-white font-inter text-sm md:text-base leading-[1.6] font-medium hover:scale-105 transition-transform duration-300 shadow-[0_0_20px_rgba(103,80,164,0.3)] hover:shadow-[0_0_30px_rgba(103,80,164,0.5)]"
                href="#projects"
              >
                View Projects
              </a>
              <a
                className="px-6 md:px-8 py-3 md:py-4 rounded-full bg-surface-container-high border border-outline-variant text-on-surface font-inter text-sm md:text-base leading-[1.6] font-medium hover:bg-surface-container-highest transition-colors duration-300 backdrop-blur-md"
                href="#contact"
              >
                Contact Me
              </a>
            </div>
          </div>
          <div className="hero-image flex-1 flex justify-center md:justify-end z-10 relative mt-8 md:mt-0">
            <div className="w-64 h-64 sm:w-72 sm:h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-2 border-primary-container/30 shadow-[0_20px_40px_rgba(0,0,0,0.4)] relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary-container/20 to-transparent mix-blend-overlay z-10 pointer-events-none"></div>
              <img
                alt="Profile Illustration"
                className="w-full h-full object-cover filter contrast-125 saturate-50"
                src="/profile.jpeg"
              />
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="animate-section relative" id="about">
          <h2 className="font-space-grotesk text-3xl md:text-4xl lg:text-[48px] font-bold leading-[1.2] tracking-[-0.01em] text-on-surface mb-8 md:mb-12 flex items-center gap-4">
            <span className="text-primary-container">01.</span> About
          </h2>
          <div className="bg-surface-container/50 backdrop-blur-xl border border-white/10 rounded-xl p-6 md:p-12 shadow-[0_20px_40px_rgba(0,0,0,0.2)]">
            <p className="font-inter text-base md:text-lg leading-[1.6] text-on-surface-variant">
              I am a final-year B.Tech Computer Science student with a deep
              passion for Artificial Intelligence, Web Development, and
              Automation. My journey revolves around exploring cutting-edge
              LLMs, building scalable platforms, and bridging the gap between
              raw data and usable products. I am particularly interested in
              startup ecosystems and developing AI agents that can solve
              real-world problems efficiently.
            </p>
          </div>
        </section>

        {/* Skills Section */}
        <section className="animate-section relative" id="skills">
          <h2 className="font-space-grotesk text-3xl md:text-4xl lg:text-[48px] font-bold leading-[1.2] tracking-[-0.01em] text-on-surface mb-8 md:mb-12 flex items-center gap-4">
            <span className="text-primary-container">02.</span> Skills
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {/* Frontend */}
            <div className="bg-surface-container/30 backdrop-blur-md border border-white/5 rounded-xl p-6 hover:bg-surface-container/50 transition-colors duration-300 group">
              <div className="w-12 h-12 rounded-lg bg-primary-container/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-primary text-2xl">
                  web
                </span>
              </div>
              <h3 className="font-space-grotesk text-xl md:text-2xl font-semibold leading-[1.3] text-on-surface mb-3">
                Frontend
              </h3>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-on-surface-variant font-inter text-xs font-semibold leading-none tracking-[0.1em]">
                  React.js
                </span>
                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-on-surface-variant font-inter text-xs font-semibold leading-none tracking-[0.1em]">
                  Tailwind CSS
                </span>
              </div>
            </div>
            {/* Backend */}
            <div className="bg-surface-container/30 backdrop-blur-md border border-white/5 rounded-xl p-6 hover:bg-surface-container/50 transition-colors duration-300 group">
              <div className="w-12 h-12 rounded-lg bg-tertiary-container/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-tertiary text-2xl">
                  dns
                </span>
              </div>
              <h3 className="font-space-grotesk text-xl md:text-2xl font-semibold leading-[1.3] text-on-surface mb-3">
                Backend
              </h3>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-on-surface-variant font-inter text-xs font-semibold leading-none tracking-[0.1em]">
                  Node.js
                </span>
              </div>
            </div>
            {/* AI/ML */}
            <div className="bg-surface-container/30 backdrop-blur-md border border-white/5 rounded-xl p-6 hover:bg-surface-container/50 transition-colors duration-300 group sm:col-span-2">
              <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-blue-400 text-2xl">
                  psychology
                </span>
              </div>
              <h3 className="font-space-grotesk text-xl md:text-2xl font-semibold leading-[1.3] text-on-surface mb-3">
                AI & Machine Learning
              </h3>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-on-surface-variant font-inter text-xs font-semibold leading-none tracking-[0.1em]">
                  LLM Models
                </span>
                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-on-surface-variant font-inter text-xs font-semibold leading-none tracking-[0.1em]">
                  GAN
                </span>
                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-on-surface-variant font-inter text-xs font-semibold leading-none tracking-[0.1em]">
                  AI Agents
                </span>
              </div>
            </div>
            {/* Tools */}
            <div className="bg-surface-container/30 backdrop-blur-md border border-white/5 rounded-xl p-6 hover:bg-surface-container/50 transition-colors duration-300 group sm:col-span-2 lg:col-span-4 flex flex-col md:flex-row items-start md:items-center gap-6">
              <div className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-purple-400 text-2xl">
                  build
                </span>
              </div>
              <div>
                <h3 className="font-space-grotesk text-xl md:text-2xl font-semibold leading-[1.3] text-on-surface mb-3">
                  Tools & Automation
                </h3>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-on-surface-variant font-inter text-xs font-semibold leading-none tracking-[0.1em]">
                    Docker
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-on-surface-variant font-inter text-xs font-semibold leading-none tracking-[0.1em]">
                    Kubernetes
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-on-surface-variant font-inter text-xs font-semibold leading-none tracking-[0.1em]">
                    Ansible
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-on-surface-variant font-inter text-xs font-semibold leading-none tracking-[0.1em]">
                    Jenkins
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-on-surface-variant font-inter text-xs font-semibold leading-none tracking-[0.1em]">
                    MS Excel
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-on-surface-variant font-inter text-xs font-semibold leading-none tracking-[0.1em]">
                    MS Word
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-on-surface-variant font-inter text-xs font-semibold leading-none tracking-[0.1em]">
                    Git
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-on-surface-variant font-inter text-xs font-semibold leading-none tracking-[0.1em]">
                    GitHub
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-on-surface-variant font-inter text-xs font-semibold leading-none tracking-[0.1em]">
                    CI/CD
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section className="animate-section relative" id="projects">
          <h2 className="font-space-grotesk text-3xl md:text-4xl lg:text-[48px] font-bold leading-[1.2] tracking-[-0.01em] text-on-surface mb-8 md:mb-12 flex items-center gap-4">
            <span className="text-primary-container">03.</span> Projects
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {/* Project 1 */}
            <div className="bg-surface-container/10 backdrop-blur-xl border border-white/10 border-t-white/20 border-l-white/20 rounded-2xl overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.3)] hover:-translate-y-2 hover:shadow-[0_30px_60px_rgba(103,80,164,0.2)] transition-all duration-300 flex flex-col h-full group">
              <div className="h-48 w-full bg-gradient-to-br from-surface-container-highest to-surface overflow-hidden relative">
                <div className="absolute inset-0 bg-primary/10 group-hover:bg-primary/0 transition-colors duration-500 z-10"></div>
                <img
                  alt="Resume Analyzer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAxds9CWvJYsfKtrjDLAnqnsZ5_76F2iEsyhClGO3eEt70ODL1NWCAXxJPXPjuRu0j4tUgr7cicMZTCaQ9KZm2cJD9nF3U5EPU4XErRsNT-yHRDJ-0tdxlH4PEipL7mXyo6eCFdhDQNptMjJOG3pgwnQACatn0fIMZAkXzRbDR4QT-HwGTAH4pPjZJqG_IY4h4S2Oy4PaZXauXSuhasqWwhCpKFToeb06vJ4v2cYAcM4rN7gyhlaotbw53DrUlAKZzA6npvX67UbNZt"
                />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="font-space-grotesk text-xl md:text-2xl font-semibold leading-[1.3] text-on-surface mb-2">
                  AI Resume Analyzer
                </h3>
                <p className="font-inter text-sm md:text-base leading-[1.6] text-on-surface-variant mb-4 flex-grow">
                  An intelligent system that evaluates resumes against job
                  descriptions using advanced LLMs to provide actionable
                  feedback and scoring.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="font-inter text-xs font-semibold leading-none tracking-[0.1em] text-primary px-2 py-1 rounded bg-primary/10">
                    React
                  </span>
                  <span className="font-inter text-xs font-semibold leading-none tracking-[0.1em] text-primary px-2 py-1 rounded bg-primary/10">
                    Node.js
                  </span>
                  <span className="font-inter text-xs font-semibold leading-none tracking-[0.1em] text-primary px-2 py-1 rounded bg-primary/10">
                    LLM
                  </span>
                </div>
                <div className="flex gap-4 mt-auto">
                  <a
                    href="https://ai-resume-analyzer-yu9f.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-medium text-on-surface hover:text-primary transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      open_in_new
                    </span>{" "}
                    Live Demo
                  </a>
                  <a
                    href="https://github.com/Amanrajraw0/Ai_Resume_Analyzer"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-medium text-on-surface hover:text-primary transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      code
                    </span>{" "}
                    GitHub
                  </a>
                </div>
              </div>
            </div>
            {/* Project 2 */}
            <div className="bg-surface-container/10 backdrop-blur-xl border border-white/10 border-t-white/20 border-l-white/20 rounded-2xl overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.3)] hover:-translate-y-2 hover:shadow-[0_30px_60px_rgba(103,80,164,0.2)] transition-all duration-300 flex flex-col h-full group">
              <div className="h-48 w-full bg-gradient-to-br from-surface-container-highest to-surface overflow-hidden relative">
                <div className="absolute inset-0 bg-primary/10 group-hover:bg-primary/0 transition-colors duration-500 z-10"></div>
                <img
                  alt="Interview Platform"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD6eIuXqkgMFJ7m1wuc52va2-cRSer1MzulJ0gaOuCYjMjMKNa8Zi3cgXEkbvAcAYqxLf8gFw7rAj4IL6AfX2q-S9ff0hAC-D3sGFKaHu2KBnJfH8IT8CDMxv1so8wKdy8T3BI9Bkrz1iCWhNXL9njbeOxM-sgsq0n38crye2TDPrFv6gtdR55x3sEeUDUC9_PvcHBeFPz3hHn2q6khF24FDsUE2ZELdpiciAaUZzjzMMHpdHP58pG-PgYL33nqKFczHYEO-asCTQlN"
                />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="font-space-grotesk text-xl md:text-2xl font-semibold leading-[1.3] text-on-surface mb-2">
                  AI Mock Interview
                </h3>
                <p className="font-inter text-sm md:text-base leading-[1.6] text-on-surface-variant mb-4 flex-grow">
                  Platform simulating technical interviews using conversational
                  AI to help candidates practice and improve their communication
                  skills.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="font-inter text-xs font-semibold leading-none tracking-[0.1em] text-primary px-2 py-1 rounded bg-primary/10">
                    React
                  </span>
                  <span className="font-inter text-xs font-semibold leading-none tracking-[0.1em] text-primary px-2 py-1 rounded bg-primary/10">
                    OpenAI API
                  </span>
                </div>
                <div className="flex gap-4 mt-auto">
                  <a
                    href="https://prepnovaai.onrender.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-medium text-on-surface hover:text-primary transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      open_in_new
                    </span>{" "}
                    Live Demo
                  </a>
                  <a
                    href="https://github.com/Amanrajraw0/Mock_InterViews_website-PrepNovaAI"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-medium text-on-surface hover:text-primary transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      code
                    </span>{" "}
                    GitHub
                  </a>
                </div>
              </div>
            </div>
            {/* Project 3 */}
            <div className="bg-surface-container/10 backdrop-blur-xl border border-white/10 border-t-white/20 border-l-white/20 rounded-2xl overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.3)] hover:-translate-y-2 hover:shadow-[0_30px_60px_rgba(103,80,164,0.2)] transition-all duration-300 flex flex-col h-full group">
              <div className="h-48 w-full bg-gradient-to-br from-surface-container-highest to-surface overflow-hidden relative">
                <div className="absolute inset-0 bg-primary/10 group-hover:bg-primary/0 transition-colors duration-500 z-10"></div>
                <img
                  alt="Todo App"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDj8z74EQq1wP5MAFhhifBYpxqoepu9EcIX0iC49mI7GpiJIBb0jESpINcFSyfBuGFaqeDCG0kKeSOZvufhNZgl9GfxdTg4Y1Iaepu1XqZUoYRqg5IrhsIn7Y_15M88QwsAP2v5_lxxWhKALsRSlttTr7xQ-uj3qRSEVQvelJotTgsEXBU9VH9z8PF6CHhqb1JhAAGBUWIRTGTIBVklzV8Iftx2kb7HzBiuAMyKyiNlovtRGmep2caNkFMvuNoh_HdZI3qadyazcNLb"
                />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="font-space-grotesk text-xl md:text-2xl font-semibold leading-[1.3] text-on-surface mb-2">
                  Todo List App
                </h3>
                <p className="font-inter text-sm md:text-base leading-[1.6] text-on-surface-variant mb-4 flex-grow">
                  A sleek, performant task management application featuring a
                  glassmorphic UI, local storage persistence, and drag-and-drop
                  functionality.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="font-inter text-xs font-semibold leading-none tracking-[0.1em] text-primary px-2 py-1 rounded bg-primary/10">
                    Tailwind
                  </span>
                  <span className="font-inter text-xs font-semibold leading-none tracking-[0.1em] text-primary px-2 py-1 rounded bg-primary/10">
                    React
                  </span>
                </div>
                <div className="flex gap-4 mt-auto">
                  <a
                    href="https://todo-app-five-sandy-24.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-medium text-on-surface hover:text-primary transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      open_in_new
                    </span>{" "}
                    Live Demo
                  </a>
                  <a
                    href="https://github.com/Amanrajraw0/Todo-App"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-medium text-on-surface hover:text-primary transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      code
                    </span>{" "}
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Experience & Achievements */}
        <section
          className="animate-section grid lg:grid-cols-2 gap-8 md:gap-16"
          id="experience"
        >
          {/* Experience */}
          <div>
            <h2 className="font-space-grotesk text-3xl md:text-4xl lg:text-[48px] font-bold leading-[1.2] tracking-[-0.01em] text-on-surface mb-8 flex items-center gap-4">
              <span className="text-primary-container">04.</span> Experience
            </h2>
            <div className="relative pl-6 md:pl-8 border-l border-white/10 space-y-8">
              <div className="relative">
                <div className="absolute -left-[30px] md:-left-[37px] top-1 w-4 h-4 rounded-full bg-primary-container border-4 border-background"></div>
                <h3 className="font-space-grotesk text-xl md:text-2xl font-semibold leading-[1.3] text-on-surface mb-1">
                  Cloud Technology Intern
                </h3>
                <p className="font-inter text-xs font-semibold leading-none tracking-[0.1em] text-primary mb-3">
                  NullClass | Sep 2025 - Nov 2025
                </p>
                <p className="font-inter text-sm md:text-base leading-[1.6] text-on-surface-variant">
                  Completed a structured Cloud Technology internship, designing
                  and implementing a CI/CD pipeline automating build, test, and
                  deployment on AWS. Utilized Docker for containerization and
                  Kubernetes for orchestration. Implemented Infrastructure as
                  Code (IaC) with Terraform and Ansible, along with monitoring
                  via Prometheus and Grafana.
                </p>
              </div>
            </div>
          </div>
          {/* Certifications */}
          <div>
            <h2 className="font-space-grotesk text-3xl md:text-4xl lg:text-[48px] font-bold leading-[1.2] tracking-[-0.01em] text-on-surface mb-8 flex items-center gap-4 mt-8 lg:mt-0">
              <span className="text-primary-container">05.</span> Certifications
            </h2>
            <div className="bg-surface-container/20 backdrop-blur-md border border-white/5 rounded-xl p-6 shadow-[0_10px_30px_rgba(0,0,0,0.2)]">
              <ul className="space-y-6">
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-tertiary mt-1 shrink-0">
                    verified
                  </span>
                  <div>
                    <h4 className="font-space-grotesk font-semibold text-on-surface">
                      Data Science & Generative AI
                    </h4>
                    <p className="font-inter text-xs text-primary mb-1">
                      NullClass | Sep 2025
                    </p>
                    <p className="font-inter text-sm md:text-base leading-[1.6] text-on-surface-variant">
                      Completed training in Data Science and built a real-time
                      Text-to-Image Generator using Generative AI.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-tertiary mt-1 shrink-0">
                    verified
                  </span>
                  <div>
                    <h4 className="font-space-grotesk font-semibold text-on-surface">
                      Cloud Technology Internship Certificate
                    </h4>
                    <p className="font-inter text-xs text-primary mb-1">
                      NullClass | Nov 2025
                    </p>
                    <p className="font-inter text-sm md:text-base leading-[1.6] text-on-surface-variant">
                      Awarded on successful completion of Cloud Technology
                      internship, recognizing technical skills and team
                      contribution.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-tertiary mt-1 shrink-0">
                    verified
                  </span>
                  <div>
                    <h4 className="font-space-grotesk font-semibold text-on-surface">
                      Power BI Workshop
                    </h4>
                    <p className="font-inter text-xs text-primary mb-1">
                      OfficeMaster | Aug 2025
                    </p>
                    <p className="font-inter text-sm md:text-base leading-[1.6] text-on-surface-variant">
                      Built professional dashboards with real-world datasets;
                      applied data modelling, DAX functions, and visualization.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-tertiary mt-1 shrink-0">
                    verified
                  </span>
                  <div>
                    <h4 className="font-space-grotesk font-semibold text-on-surface">
                      Fundamentals of Docker & Kubernetes
                    </h4>
                    <p className="font-inter text-xs text-primary mb-1">
                      Scaler | Nov 2025
                    </p>
                    <p className="font-inter text-sm md:text-base leading-[1.6] text-on-surface-variant">
                      Attended a focused masterclass on containerization,
                      orchestration, and DevOps workflows for scalable
                      deployment.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section
          className="animate-section mb-16 md:mb-24 max-w-2xl mx-auto w-full"
          id="contact"
        >
          <h2 className="font-space-grotesk text-3xl md:text-4xl lg:text-[48px] font-bold leading-[1.2] tracking-[-0.01em] text-on-surface mb-4 text-center">
            Get In Touch
          </h2>
          <p className="font-inter text-sm md:text-base leading-[1.6] text-on-surface-variant text-center mb-8">
            Currently open for new opportunities. Whether you have a question or
            just want to say hi, I'll try my best to get back to you!
          </p>
          <ContactForm />
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-white/10 bg-transparent mt-auto">
        <div className="max-w-7xl mx-auto px-6 md:px-8 flex flex-col md:flex-row justify-between items-center gap-6 py-12 md:py-16">
          <div className="text-lg font-bold text-white font-space-grotesk tracking-tight">
            CS Portfolio
          </div>
          <div className="text-slate-500 font-space-grotesk text-sm">
            © 2024 CS Portfolio. Built with precision.
          </div>
          <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6">
            <a
              href="https://github.com/Amanrajraw0"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-cyan-400 transition-colors font-space-grotesk text-sm cursor-pointer"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/Amanrajraw0"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-cyan-400 transition-colors font-space-grotesk text-sm cursor-pointer"
            >
              LinkedIn
            </a>
            <a
              href="https://twitter.com/Amanrajraw0"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-cyan-400 transition-colors font-space-grotesk text-sm cursor-pointer"
            >
              Twitter
            </a>
            <a
              href="mailto:raj362256@gmail.com"
              className="text-slate-500 hover:text-cyan-400 transition-colors font-space-grotesk text-sm cursor-pointer"
            >
              Email
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
