import { Shield } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 py-12">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Shield className="h-6 w-6 text-blue-600" />
          <span className="font-bold text-lg text-slate-900">TechShield Solutions</span>
        </div>
        <p className="text-slate-500 text-sm">
          © {new Date().getFullYear()} TechShield Solutions. Built with Django & Next.js.
        </p>
      </div>
    </footer>
  );
}