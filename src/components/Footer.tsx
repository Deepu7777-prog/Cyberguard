import Link from "next/link";
import { Shield, Mail, Globe, Lock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#020617] pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 group mb-4">
              <Shield className="w-8 h-8 text-primary" />
              <span className="font-orbitron font-bold text-2xl tracking-wider text-white">
                CYBER<span className="text-primary">GUARD</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              Your AI-powered personal cyber protection system. Detect, analyze, and prevent digital scams in real-time.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="p-2 rounded-full bg-white/5 text-gray-400 hover:text-primary hover:bg-white/10 transition-colors">
                <Globe className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-full bg-white/5 text-gray-400 hover:text-primary hover:bg-white/10 transition-colors">
                <Lock className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Platform</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/scan" className="text-sm text-gray-400 hover:text-primary transition-colors">Scan Tools</Link>
              </li>
              <li>
                <Link href="/dashboard" className="text-sm text-gray-400 hover:text-primary transition-colors">Dashboard</Link>
              </li>
              <li>
                <Link href="/awareness" className="text-sm text-gray-400 hover:text-primary transition-colors">Awareness Hub</Link>
              </li>
              <li>
                <Link href="/report" className="text-sm text-gray-400 hover:text-primary transition-colors">Report a Scam</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Support & Help</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/support" className="text-sm text-gray-400 hover:text-primary transition-colors">Support Portal</Link>
              </li>
              <li>
                <Link href="/support#emergency" className="text-sm text-gray-400 hover:text-primary transition-colors">Emergency Contacts</Link>
              </li>
              <li>
                <Link href="/support#women-safety" className="text-sm text-gray-400 hover:text-primary transition-colors">Women Safety</Link>
              </li>
              <li>
                <Link href="/support#students" className="text-sm text-gray-400 hover:text-primary transition-colors">Student Resources</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Stay Safe</h3>
            <p className="text-sm text-gray-400 mb-4">Get the latest security alerts and tips.</p>
            <form className="flex gap-2">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-primary/50 w-full"
              />
              <button 
                type="submit" 
                className="bg-primary/10 text-primary border border-primary/20 p-2 rounded-lg hover:bg-primary hover:text-black transition-colors"
                aria-label="Subscribe"
              >
                <Mail className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} CyberGuard. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-sm text-gray-500 hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="text-sm text-gray-500 hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
