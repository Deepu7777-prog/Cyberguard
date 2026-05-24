"use client";

import { motion } from "framer-motion";
import { BookOpen, TrendingUp, ShieldAlert, ChevronRight, Video, FileText } from "lucide-react";
import Link from "next/link";

export default function AwarenessHub() {
  const latestAlerts = [
    {
      id: 1,
      title: "New 'TRAI' Disconnection Scam Warning",
      category: "Critical Alert",
      date: "Today",
      color: "red"
    },
    {
      id: 2,
      title: "Rise in Fake Trading Apps on Play Store",
      category: "Warning",
      date: "Yesterday",
      color: "yellow"
    },
    {
      id: 3,
      title: "How to spot AI voice cloning calls",
      category: "Guide",
      date: "2 days ago",
      color: "blue"
    }
  ];

  const guides = [
    {
      title: "The Ultimate Guide to Password Security",
      desc: "Learn how to create bulletproof passwords and manage them securely without forgetting.",
      icon: <FileText className="w-6 h-6 text-primary" />,
      readTime: "5 min read"
    },
    {
      title: "Recognizing UPI Fraud Patterns",
      desc: "Detailed breakdown of how scammers manipulate users into sending money via UPI.",
      icon: <ShieldAlert className="w-6 h-6 text-accent" />,
      readTime: "8 min read"
    },
    {
      title: "Digital Safety for Seniors",
      desc: "A simplified guide you can share with your parents and grandparents.",
      icon: <BookOpen className="w-6 h-6 text-green-400" />,
      readTime: "12 min read"
    }
  ];

  return (
    <div className="min-h-screen bg-[#020617] pt-28 pb-20">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl md:text-5xl font-orbitron font-bold text-white mb-6">
              Awareness <span className="text-primary">Hub</span>
            </h1>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto font-inter">
              Education is the best defense. Stay updated on the latest threats and learn how to protect your digital life.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Main Content - Guides */}
          <div className="lg:col-span-8 space-y-10">
            <section>
              <h2 className="text-2xl font-poppins font-semibold text-white mb-6 flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-primary" />
                Featured Guides
              </h2>
              
              <div className="grid gap-6">
                {guides.map((guide, idx) => (
                  <div key={idx} className="group p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-primary/30 hover:bg-white/[0.04] transition-all cursor-pointer">
                    <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
                      <div className="w-16 h-16 rounded-xl bg-[#0a0f1c] flex items-center justify-center shrink-0 border border-white/10 group-hover:scale-110 transition-transform">
                        {guide.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-primary transition-colors">{guide.title}</h3>
                        <p className="text-sm text-gray-400 mb-3">{guide.desc}</p>
                        <div className="flex items-center gap-4 text-xs font-medium">
                          <span className="text-gray-500">{guide.readTime}</span>
                          <span className="text-primary flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0">
                            Read full guide <ChevronRight className="w-3 h-3" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-poppins font-semibold text-white mb-6 flex items-center gap-2">
                <Video className="w-6 h-6 text-accent" />
                Video Tutorials
              </h2>
              <div className="grid sm:grid-cols-2 gap-6">
                {[1, 2].map((i) => (
                  <div key={i} className="rounded-2xl overflow-hidden border border-white/5 bg-white/[0.02] group cursor-pointer">
                    <div className="aspect-video bg-[#0a0f1c] relative flex items-center justify-center border-b border-white/5">
                      <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-primary group-hover:text-black transition-colors z-10">
                        <svg className="w-5 h-5 ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                      </div>
                      {/* Fake Thumbnail */}
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-purple-900/20 mix-blend-overlay"></div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-medium text-white mb-1 group-hover:text-primary transition-colors">How to setup 2FA everywhere</h3>
                      <p className="text-xs text-gray-500">4 mins • Security Basics</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar - Alerts */}
          <div className="lg:col-span-4">
            <div className="sticky top-28 space-y-6">
              
              <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6">
                <h2 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-red-400" />
                  Live Threat Alerts
                </h2>
                
                <div className="space-y-4">
                  {latestAlerts.map((alert) => (
                    <div key={alert.id} className="pb-4 border-b border-white/5 last:border-0 last:pb-0">
                      <div className="flex items-center justify-between mb-2">
                        <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-sm ${
                          alert.color === 'red' ? 'bg-red-500/10 text-red-400' :
                          alert.color === 'yellow' ? 'bg-yellow-500/10 text-yellow-400' :
                          'bg-blue-500/10 text-blue-400'
                        }`}>
                          {alert.category}
                        </span>
                        <span className="text-xs text-gray-500">{alert.date}</span>
                      </div>
                      <Link href="#" className="font-medium text-gray-200 hover:text-white hover:underline block text-sm">
                        {alert.title}
                      </Link>
                    </div>
                  ))}
                </div>
                
                <button className="w-full mt-6 py-2.5 bg-white/5 hover:bg-white/10 text-sm font-medium text-white rounded-lg transition-colors border border-white/10">
                  View All Alerts
                </button>
              </div>

              <div className="bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 rounded-2xl p-6 text-center">
                <ShieldAlert className="w-10 h-10 text-primary mx-auto mb-4" />
                <h3 className="font-semibold text-white mb-2">Stay Updated</h3>
                <p className="text-sm text-gray-400 mb-6">Get weekly summaries of new scams and protection tips in your inbox.</p>
                <form className="flex flex-col gap-3">
                  <input type="email" placeholder="Your email address" className="w-full bg-[#0a0f1c] border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-primary/50" />
                  <button type="button" className="w-full py-2 bg-primary text-black text-sm font-bold rounded-lg hover:bg-primary-hover transition-colors">
                    Subscribe
                  </button>
                </form>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
