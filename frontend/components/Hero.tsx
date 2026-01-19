import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <span className="inline-block py-1 px-3 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold mb-6">
          🚀 Elevating Business Technology
        </span>
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-6 leading-tight">
          Secure. Scalable. <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Innovative.</span>
        </h1>
        <p className="mt-4 text-xl text-slate-600 max-w-2xl mx-auto mb-10">
          We build enterprise-grade web platforms and secure API architectures designed to help your business grow without limits.
        </p>
        <div className="flex justify-center gap-4">
          <button className="flex items-center gap-2 bg-blue-600 text-white px-8 py-3.5 rounded-lg font-semibold hover:bg-blue-700 transition shadow-xl shadow-blue-600/20">
            View Our Work <ArrowRight className="h-5 w-5" />
          </button>
          <button className="px-8 py-3.5 rounded-lg font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 transition">
            Contact Sales
          </button>
        </div>
      </div>
      
      {/* Background Decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-40">
         <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
         <div className="absolute top-20 right-10 w-72 h-72 bg-indigo-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      </div>
    </section>
  );
}