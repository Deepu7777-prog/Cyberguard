"use client";

import { motion } from "framer-motion";
import { 
  ShieldCheck, AlertTriangle, Activity, 
  Search, FileText, Bell, CheckCircle, 
  ArrowUpRight, Clock
} from "lucide-react";
import Link from "next/link";

export default function Dashboard() {
  const recentScans = [
    { id: 1, type: "Link", target: "bit.ly/claim-prize-882", status: "dangerous", time: "2 mins ago" },
    { id: 2, type: "Message", target: "WhatsApp: +91 98765...", status: "safe", time: "1 hour ago" },
    { id: 3, type: "Payment", target: "UPI: unknown@ybl", status: "suspicious", time: "3 hours ago" },
    { id: 4, type: "Job", target: "Data Entry - Remote", status: "dangerous", time: "Yesterday" },
  ];

  return (
    <div className="min-h-screen bg-[#020617] pt-28 pb-20">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-orbitron font-bold text-white mb-2">Command Center</h1>
            <p className="text-gray-400">Welcome back. System is actively monitoring for threats.</p>
          </div>
          <div className="mt-4 md:mt-0 flex items-center gap-4">
            <button className="relative p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
              <Bell className="w-5 h-5 text-gray-300" />
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-[#020617]"></span>
            </button>
            <Link 
              href="/scan"
              className="px-5 py-2.5 bg-primary text-black font-semibold rounded-xl hover:bg-primary-hover transition-colors flex items-center gap-2"
            >
              <Search className="w-4 h-4" />
              New Scan
            </Link>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <ShieldCheck className="w-24 h-24" />
            </div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center text-green-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-medium text-gray-300">Protection Status</h3>
            </div>
            <div className="text-3xl font-bold text-white mb-1">Active</div>
            <p className="text-sm text-green-400">System secure</p>
          </div>

          <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Activity className="w-24 h-24" />
            </div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
                <Activity className="w-5 h-5" />
              </div>
              <h3 className="font-medium text-gray-300">Total Scans</h3>
            </div>
            <div className="text-3xl font-bold text-white mb-1">128</div>
            <p className="text-sm text-gray-400">This month</p>
          </div>

          <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <AlertTriangle className="w-24 h-24" />
            </div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-red-500/20 flex items-center justify-center text-red-400">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <h3 className="font-medium text-gray-300">Threats Blocked</h3>
            </div>
            <div className="text-3xl font-bold text-white mb-1">12</div>
            <p className="text-sm text-red-400">+3 since last week</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Recent Scans */}
          <div className="lg:col-span-2 bg-white/[0.02] border border-white/5 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-white">Recent Activity</h2>
              <button className="text-sm text-primary hover:text-primary-hover flex items-center gap-1">
                View All <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
            
            <div className="space-y-4">
              {recentScans.map((scan) => (
                <div key={scan.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors border border-white/5 gap-4">
                  <div className="flex items-center gap-4">
                    <div className={`w-2 h-10 rounded-full ${
                      scan.status === "safe" ? "bg-green-500" :
                      scan.status === "suspicious" ? "bg-yellow-500" : "bg-red-500"
                    }`} />
                    <div>
                      <h4 className="font-medium text-white">{scan.type} Scan</h4>
                      <p className="text-sm text-gray-400 truncate max-w-[200px] sm:max-w-[300px]">{scan.target}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between sm:justify-end gap-6 sm:w-1/3">
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full border ${
                      scan.status === "safe" ? "bg-green-500/10 text-green-400 border-green-500/20" :
                      scan.status === "suspicious" ? "bg-yellow-500/10 text-yellow-400 border-yellow-500/20" : 
                      "bg-red-500/10 text-red-400 border-red-500/20"
                    }`}>
                      {scan.status.charAt(0).toUpperCase() + scan.status.slice(1)}
                    </span>
                    <span className="text-xs text-gray-500 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {scan.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions & Alerts */}
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-red-500/10 to-transparent border border-red-500/20 rounded-2xl p-6 relative overflow-hidden">
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-red-500/20 blur-3xl rounded-full"></div>
              <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-400" /> Action Required
              </h2>
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl">
                <h4 className="text-sm font-medium text-red-200 mb-1">New Phishing Campaign Detected</h4>
                <p className="text-xs text-red-200/70 mb-3">We've identified a spike in fake delivery SMS scams. Be cautious of links claiming package delays.</p>
                <button className="text-xs font-semibold bg-red-500 text-white px-3 py-1.5 rounded-lg w-full hover:bg-red-600 transition-colors">
                  Read Report
                </button>
              </div>
            </div>

            <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-white mb-4">Quick Links</h2>
              <div className="grid grid-cols-2 gap-3">
                <Link href="/scan" className="p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors border border-white/5 flex flex-col items-center justify-center gap-2 text-center group">
                  <Search className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
                  <span className="text-sm font-medium text-gray-300">Run Scan</span>
                </Link>
                <Link href="/report" className="p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors border border-white/5 flex flex-col items-center justify-center gap-2 text-center group">
                  <FileText className="w-6 h-6 text-blue-400 group-hover:scale-110 transition-transform" />
                  <span className="text-sm font-medium text-gray-300">File Report</span>
                </Link>
                <Link href="/support" className="p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors border border-white/5 flex flex-col items-center justify-center gap-2 text-center group col-span-2">
                  <ShieldCheck className="w-6 h-6 text-green-400 group-hover:scale-110 transition-transform" />
                  <span className="text-sm font-medium text-gray-300">Support Center</span>
                </Link>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
