"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Shield, Lock, Search, AlertTriangle, ArrowRight, ShieldCheck, CreditCard, MessageSquare, Briefcase } from "lucide-react";

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const features = [
    {
      title: "Message Scanner",
      description: "Detect phishing & scams in SMS/WhatsApp",
      icon: <MessageSquare className="w-6 h-6 text-primary" />,
      link: "/scan#message"
    },
    {
      title: "Link Analyzer",
      description: "Check URLs for malicious intent before clicking",
      icon: <Search className="w-6 h-6 text-accent" />,
      link: "/scan#link"
    },
    {
      title: "Payment Risk",
      description: "Verify payment details for potential fraud",
      icon: <CreditCard className="w-6 h-6 text-green-400" />,
      link: "/scan#payment"
    },
    {
      title: "Job Verification",
      description: "Analyze job offers for common scam patterns",
      icon: <Briefcase className="w-6 h-6 text-pink-400" />,
      link: "/scan#job"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden flex items-center min-h-[90vh]">
        {/* Animated Background Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] z-[-1]" />
        
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-8"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>AI-Powered Threat Detection Engine v2.0 Active</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-orbitron text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight"
          >
            Stay Safe from <br />
            <span className="text-gradient glow-effect">Digital Scams</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-inter"
          >
            Your personal cyber protection platform. Detect phishing, analyze suspicious links, 
            and prevent fraud in real-time with our advanced AI tools.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/scan"
              className="w-full sm:w-auto px-8 py-4 bg-primary text-black font-semibold rounded-lg hover:bg-primary-hover transition-all flex items-center justify-center gap-2 group shadow-[0_0_20px_rgba(0,229,255,0.3)] hover:shadow-[0_0_30px_rgba(0,229,255,0.5)]"
            >
              <Search className="w-5 h-5" />
              <span>Scan Suspicious Link</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/support"
              className="w-full sm:w-auto px-8 py-4 bg-white/5 text-white border border-white/10 font-semibold rounded-lg hover:bg-white/10 transition-all flex items-center justify-center gap-2"
            >
              <AlertTriangle className="w-5 h-5 text-yellow-500" />
              <span>Report an Incident</span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Core Tools Section */}
      <section className="py-24 bg-[#020617] relative">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="font-orbitron text-3xl md:text-4xl font-bold mb-4">Intelligent Protection</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Our suite of AI-powered tools analyzes potential threats across multiple channels to keep you safe.
            </p>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {features.map((feature, idx) => (
              <motion.div key={idx} variants={itemVariants}>
                <Link href={feature.link} className="block group h-full">
                  <div className="glass-card rounded-2xl p-6 h-full transition-all duration-300 group-hover:-translate-y-2 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-colors" />
                    
                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      {feature.icon}
                    </div>
                    
                    <h3 className="font-space text-xl font-semibold text-white mb-2 group-hover:text-primary transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-gray-400 text-sm">
                      {feature.description}
                    </p>
                    
                    <div className="mt-6 flex items-center text-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity -translate-x-4 group-hover:translate-x-0 transform duration-300">
                      Try Tool <ArrowRight className="w-4 h-4 ml-1" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats/Trust Section */}
      <section className="py-20 border-y border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-accent/5 blur-3xl rounded-full translate-y-1/2" />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "99.9%", label: "Detection Rate" },
              { value: "2M+", label: "Threats Blocked" },
              { value: "<1s", label: "Analysis Time" },
              { value: "24/7", label: "Active Monitoring" }
            ].map((stat, idx) => (
              <div key={idx}>
                <div className="text-4xl md:text-5xl font-orbitron font-bold text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-500 mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-400 uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
