"use client";
import { useEffect, useState } from 'react';
import axios from 'axios';
import { ExternalLink, Layers } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  client_name: string;
  summary: string;
  image: string;
  project_url: string;
}

export default function PortfolioSection() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/projects/')
      .then(res => {
        setProjects(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <section id="portfolio" className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <span className="text-blue-600 font-semibold tracking-wide uppercase text-sm">Our Work</span>
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl mt-2">Recent Projects</h2>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-pulse">
            <div className="h-80 bg-slate-200 rounded-xl"></div>
            <div className="h-80 bg-slate-200 rounded-xl"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10">
            {projects.map((project) => (
              <div key={project.id} className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300">
                {/* Image Area */}
                <div className="h-64 overflow-hidden bg-slate-200 relative">
                  {project.image ? (
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full text-slate-400">
                      <Layers className="h-16 w-16" />
                    </div>
                  )}
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-blue-900/0 group-hover:bg-blue-900/60 transition-colors duration-300 flex items-center justify-center">
                     {project.project_url && (
                        <a href={project.project_url} target="_blank" className="opacity-0 group-hover:opacity-100 bg-white text-blue-900 px-6 py-2 rounded-full font-bold transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 flex items-center gap-2">
                           View Live <ExternalLink className="h-4 w-4" />
                        </a>
                     )}
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-8">
                  <div className="text-sm text-blue-600 font-medium mb-2">{project.client_name}</div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">{project.title}</h3>
                  <p className="text-slate-600 leading-relaxed line-clamp-3">{project.summary}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}