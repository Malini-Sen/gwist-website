"use client";

import React from "react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { Sparkles } from "lucide-react";
import projectsData from "../data/projects.json";

interface Project {
  id: string;
  category: string;
  title: string;
  description: string;
  tags: string[];
  gradient?: string;
  imagePath?: string;
  link?: string;
}

export default function ProjectsPage() {
  const projects = projectsData.projects as Project[];

  return (
    <div className="min-h-screen bg-[#f5f1eb]">
      <Navbar />

      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#0d6d6e] opacity-[0.07] rounded-full blur-3xl animate-pulse" />
          <div className="absolute -bottom-32 -left-32 w-[500px] h-[500px] bg-[#2E3538] opacity-[0.05] rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-5xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full mb-6 border border-[#0d6d6e]/20">
              <Sparkles className="w-4 h-4 text-[#0d6d6e]" />
              <span className="text-sm font-medium text-gray-700">
                Student-Led Builds
              </span>
            </div>

            <h1 className="font-serif text-6xl md:text-7xl lg:text-8xl font-light text-[#2E3538] mb-6 leading-tight">
              Our <span className="text-[#0d6d6e]">Projects</span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl">
              Technical projects and community tools built by GWiST members.
            </p>
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div
                key={project.id}
                className="relative bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 h-full flex flex-col"
              >
                <div
                  className="relative h-48 overflow-hidden flex-shrink-0"
                  style={
                    project.imagePath
                      ? undefined
                      : {
                          background:
                            project.gradient ||
                            "linear-gradient(135deg, #0d6d6e 0%, #2E3538 100%)",
                        }
                  }
                >
                  {project.imagePath && (
                    <img
                      src={
                        project.imagePath.startsWith("http") ||
                        project.imagePath.startsWith("/")
                          ? project.imagePath
                          : `/${project.imagePath}`
                      }
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="text-white text-xs font-bold uppercase tracking-wider select-none drop-shadow-lg">
                      {project.category}
                    </span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="font-serif text-2xl font-bold text-white leading-tight line-clamp-2">
                      {project.title}
                    </h3>
                  </div>
                </div>

                <div className="p-6 flex flex-col grow">
                  <p className="text-gray-700 text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2.5 py-0.5 rounded-full bg-[#f5f1eb] text-[#2E3538] border border-[#e3dcd0]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex-1" />
                  <a
                    href={project.link || "#"}
                    className="w-full bg-[#2E3538] text-white hover:bg-[#0d6d6e] py-3.5 px-6 font-semibold flex items-center justify-center mt-auto transition-colors duration-300 rounded-xl cursor-pointer"
                  >
                    Explore
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
