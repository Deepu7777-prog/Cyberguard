"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Shield, Phone, AlertCircle, Heart, BookOpen, ExternalLink, ArrowRight, CheckCircle2, Lock } from "lucide-react";
import Link from "next/link";

export default function SupportPortal() {
  const [activeTab, setActiveTab] = useState("guide");

  return (
    <div className="min-h-screen bg-[#020617] text-gray-200 font-inter">
      {/* Gentle Hero Section */}
      <section className="relative pt-20 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f172a] to-transparent z-[-1]" />
        
        <div className="container mx-auto px-4 md:px-6 text-center max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-400 mb-6">
              <Heart className="w-8 h-8" />
            </div>
            <h1 className="text-4xl md:text-5xl font-poppins font-bold text-white mb-6">
              You are not alone. <br /> We are here to help.
            </h1>
            <p className="text-lg text-gray-400 mb-10 max-w-2xl mx-auto">
              If you've been a victim of a scam or feel unsafe online, take a deep breath. 
              This is a safe space to find guidance, report incidents, and get immediate help.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                href="/report" 
                className="w-full sm:w-auto px-8 py-4 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-blue-900/20"
              >
                <Shield className="w-5 h-5" />
                Report Safely & Anonymously
              </Link>
              <a 
                href="#emergency" 
                className="w-full sm:w-auto px-8 py-4 bg-white/5 text-white font-medium rounded-xl border border-white/10 hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
              >
                <Phone className="w-5 h-5 text-green-400" />
                Emergency Contacts
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Banner */}
      <div className="border-y border-white/5 bg-white/[0.02]">
        <div className="container mx-auto px-4 py-4 flex flex-wrap items-center justify-center gap-8 text-sm text-gray-400">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-green-400" />
            <span>100% Confidential</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-green-400" />
            <span>No Judgment</span>
          </div>
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-green-400" />
            <span>Encrypted Data</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Main Content Area */}
          <div className="lg:col-span-8">
            {/* Action Guide Tabs */}
            <div className="bg-white/[0.03] border border-white/10 rounded-2xl overflow-hidden mb-10">
              <div className="flex border-b border-white/10">
                <button 
                  onClick={() => setActiveTab("guide")}
                  className={`flex-1 py-4 text-sm font-medium transition-colors ${activeTab === "guide" ? "bg-blue-500/10 text-blue-400 border-b-2 border-blue-500" : "text-gray-400 hover:bg-white/5"}`}
                >
                  Step-by-Step Guide
                </button>
                <button 
                  onClick={() => setActiveTab("women")}
                  className={`flex-1 py-4 text-sm font-medium transition-colors ${activeTab === "women" ? "bg-pink-500/10 text-pink-400 border-b-2 border-pink-500" : "text-gray-400 hover:bg-white/5"}`}
                >
                  Women Safety
                </button>
                <button 
                  onClick={() => setActiveTab("students")}
                  className={`flex-1 py-4 text-sm font-medium transition-colors ${activeTab === "students" ? "bg-green-500/10 text-green-400 border-b-2 border-green-500" : "text-gray-400 hover:bg-white/5"}`}
                >
                  Student Protection
                </button>
              </div>

              <div className="p-6 md:p-8">
                {activeTab === "guide" && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                    <h2 className="text-2xl font-poppins font-semibold text-white mb-4">What to do after a scam</h2>
                    
                    <div className="space-y-4">
                      <div className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
                        <div className="w-8 h-8 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold shrink-0">1</div>
                        <div>
                          <h3 className="text-white font-medium mb-1">Do not panic or blame yourself</h3>
                          <p className="text-sm text-gray-400">Scammers use advanced psychological tactics. It can happen to anyone. Stay calm.</p>
                        </div>
                      </div>
                      <div className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
                        <div className="w-8 h-8 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold shrink-0">2</div>
                        <div>
                          <h3 className="text-white font-medium mb-1">Block the scammer immediately</h3>
                          <p className="text-sm text-gray-400">Stop all communication. Do not send more money, even if they promise a refund or threaten you.</p>
                        </div>
                      </div>
                      <div className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
                        <div className="w-8 h-8 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold shrink-0">3</div>
                        <div>
                          <h3 className="text-white font-medium mb-1">Save proof & evidence</h3>
                          <p className="text-sm text-gray-400">Take screenshots of chats, payment receipts, profiles, and URLs before they are deleted.</p>
                        </div>
                      </div>
                      <div className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
                        <div className="w-8 h-8 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold shrink-0">4</div>
                        <div>
                          <h3 className="text-white font-medium mb-1">Contact your bank (if money is involved)</h3>
                          <p className="text-sm text-gray-400">Call your bank's fraud department immediately. They may be able to freeze the transaction.</p>
                        </div>
                      </div>
                      <div className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
                        <div className="w-8 h-8 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold shrink-0">5</div>
                        <div>
                          <h3 className="text-white font-medium mb-1">Report to Cyber Police</h3>
                          <p className="text-sm text-gray-400">File an official complaint at cybercrime.gov.in or call 1930.</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === "women" && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                    <h2 className="text-2xl font-poppins font-semibold text-white mb-4 flex items-center gap-2">
                      <Heart className="text-pink-400 w-6 h-6" /> Women Safety Resources
                    </h2>
                    <p className="text-gray-400 text-sm mb-6">We provide a strictly confidential environment for reporting online harassment, non-consensual image sharing, and cyberstalking.</p>
                    
                    <div className="grid sm:grid-cols-2 gap-4 mb-6">
                      <div className="p-5 rounded-xl bg-pink-500/5 border border-pink-500/10">
                        <h4 className="text-white font-medium mb-2">Online Harassment</h4>
                        <p className="text-sm text-gray-400 mb-4">Do not delete messages. Take screenshots and block the user. Report to the platform and police.</p>
                      </div>
                      <div className="p-5 rounded-xl bg-pink-500/5 border border-pink-500/10">
                        <h4 className="text-white font-medium mb-2">Privacy Settings</h4>
                        <p className="text-sm text-gray-400 mb-4">Lock your social profiles. Never share live locations. Review your followers list regularly.</p>
                      </div>
                    </div>

                    <div className="p-5 rounded-xl bg-red-500/10 border border-red-500/20">
                      <h4 className="text-red-400 font-medium mb-2 flex items-center gap-2">
                        <AlertCircle className="w-4 h-4" /> If you feel physically unsafe:
                      </h4>
                      <p className="text-sm text-gray-300">
                        Call the Women Helpline <strong>181</strong> or Police Emergency <strong>100</strong> immediately. Do not hesitate.
                      </p>
                    </div>
                  </motion.div>
                )}

                {activeTab === "students" && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                    <h2 className="text-2xl font-poppins font-semibold text-white mb-4 flex items-center gap-2">
                      <BookOpen className="text-green-400 w-6 h-6" /> Student Protection Center
                    </h2>
                    <p className="text-gray-400 text-sm mb-6">Students are frequently targeted by specific scams regarding jobs, loans, and education.</p>
                    
                    <div className="space-y-4">
                      <div className="p-5 rounded-xl bg-green-500/5 border border-green-500/10">
                        <h4 className="text-white font-medium mb-1">Fake Job/Internship Scams</h4>
                        <p className="text-sm text-gray-400">If a company asks you to "pay for a laptop", "training kit", or "registration fee", it is 100% a scam. Legitimate companies pay you, not the other way around.</p>
                      </div>
                      <div className="p-5 rounded-xl bg-green-500/5 border border-green-500/10">
                        <h4 className="text-white font-medium mb-1">Student Loan & Scholarship Fraud</h4>
                        <p className="text-sm text-gray-400">Never pay an "advance fee" for a loan or scholarship. Verify the organization on official government portals.</p>
                      </div>
                      <div className="p-5 rounded-xl bg-green-500/5 border border-green-500/10">
                        <h4 className="text-white font-medium mb-1">Blackmail / Sextortion</h4>
                        <p className="text-sm text-gray-400">If you are being blackmailed with private photos, DO NOT PAY. Scammers will only demand more. Block them immediately and report to authorities.</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
            
            {/* Direct Official Link */}
            <div className="p-6 md:p-8 rounded-2xl bg-gradient-to-r from-blue-900/40 to-indigo-900/40 border border-blue-500/20 flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">National Cyber Crime Reporting Portal</h3>
                <p className="text-sm text-blue-200">File an official complaint with the Government of India.</p>
              </div>
              <a 
                href="https://cybercrime.gov.in" 
                target="_blank" 
                rel="noopener noreferrer"
                className="shrink-0 px-6 py-3 bg-white text-blue-900 font-semibold rounded-lg hover:bg-blue-50 transition-colors flex items-center gap-2"
              >
                Visit Portal <ExternalLink className="w-4 h-4" />
              </a>
            </div>

          </div>

          {/* Sidebar / Emergency Contacts */}
          <div className="lg:col-span-4 space-y-6" id="emergency">
            <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10">
              <h3 className="font-poppins font-semibold text-lg text-white mb-6 flex items-center gap-2">
                <Phone className="w-5 h-5 text-red-400" /> Emergency Helplines
              </h3>
              
              <div className="space-y-4">
                <a href="tel:1930" className="block p-4 rounded-xl bg-red-500/10 border border-red-500/20 hover:bg-red-500/20 transition-colors group">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-semibold text-white group-hover:text-red-400 transition-colors">1930</span>
                    <Phone className="w-4 h-4 text-red-400" />
                  </div>
                  <p className="text-xs text-gray-400">Cyber Financial Fraud Helpline</p>
                </a>
                
                <a href="tel:181" className="block p-4 rounded-xl bg-pink-500/10 border border-pink-500/20 hover:bg-pink-500/20 transition-colors group">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-semibold text-white group-hover:text-pink-400 transition-colors">181</span>
                    <Phone className="w-4 h-4 text-pink-400" />
                  </div>
                  <p className="text-xs text-gray-400">Women Helpline (Domestic/Online Abuse)</p>
                </a>
                
                <a href="tel:100" className="block p-4 rounded-xl bg-blue-500/10 border border-blue-500/20 hover:bg-blue-500/20 transition-colors group">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-semibold text-white group-hover:text-blue-400 transition-colors">100 / 112</span>
                    <Phone className="w-4 h-4 text-blue-400" />
                  </div>
                  <p className="text-xs text-gray-400">National Police Emergency</p>
                </a>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-blue-900/20 border border-blue-500/20 text-center">
              <Shield className="w-10 h-10 text-blue-400 mx-auto mb-4 opacity-80" />
              <h3 className="font-medium text-white mb-2">Want to help others?</h3>
              <p className="text-sm text-gray-400 mb-6">Report scams anonymously to our database to help us detect them for other users.</p>
              <Link 
                href="/report"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-blue-600/20 text-blue-400 font-medium rounded-lg hover:bg-blue-600/30 transition-colors w-full"
              >
                Submit Anonymous Report
              </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
