"use client";

import { useState } from "react";
import { Shield, Upload, Lock, CheckCircle, AlertCircle, Info } from "lucide-react";

export default function ReportPage() {
  const [isAnonymous, setIsAnonymous] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-[#020617] flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white/[0.02] border border-green-500/20 rounded-2xl p-8 text-center">
          <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-400" />
          </div>
          <h2 className="text-2xl font-semibold text-white mb-4">Report Submitted Successfully</h2>
          <p className="text-gray-400 mb-8">
            Thank you for helping us make the internet a safer place. Your report has been securely logged and will be analyzed by our AI system.
          </p>
          <button 
            onClick={() => setIsSuccess(false)}
            className="px-6 py-3 bg-white/5 hover:bg-white/10 text-white rounded-lg transition-colors"
          >
            Submit Another Report
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020617] pt-28 pb-20">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        
        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl font-orbitron font-bold text-white mb-4">Report a Scam</h1>
          <p className="text-gray-400">
            Help us protect others by reporting suspicious activities. Our AI uses this data to improve threat detection.
          </p>
        </div>

        <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 flex items-start gap-3 mb-8">
          <Lock className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
          <div>
            <h4 className="text-blue-100 font-medium mb-1">Your privacy is guaranteed</h4>
            <p className="text-sm text-blue-200/70">
              Your information is safe and confidential. We do not share your personal data without consent. You can choose to report completely anonymously.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8 bg-white/[0.02] border border-white/5 rounded-2xl p-6 md:p-8">
          
          {/* Identity Selection */}
          <div className="space-y-4">
            <label className="text-sm font-medium text-gray-300">How would you like to report?</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setIsAnonymous(true)}
                className={`p-4 rounded-xl border text-left transition-all ${
                  isAnonymous 
                    ? "bg-primary/10 border-primary text-white" 
                    : "bg-white/5 border-white/10 text-gray-400 hover:bg-white/10"
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <Shield className={`w-5 h-5 ${isAnonymous ? "text-primary" : "text-gray-400"}`} />
                  <span className="font-medium">Anonymously</span>
                </div>
                <p className="text-xs opacity-70">We won't collect your name or contact details.</p>
              </button>
              
              <button
                type="button"
                onClick={() => setIsAnonymous(false)}
                className={`p-4 rounded-xl border text-left transition-all ${
                  !isAnonymous 
                    ? "bg-primary/10 border-primary text-white" 
                    : "bg-white/5 border-white/10 text-gray-400 hover:bg-white/10"
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <Info className={`w-5 h-5 ${!isAnonymous ? "text-primary" : "text-gray-400"}`} />
                  <span className="font-medium">With Details</span>
                </div>
                <p className="text-xs opacity-70">Provide details so we can contact you if needed.</p>
              </button>
            </div>
          </div>

          {!isAnonymous && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300">Full Name</label>
                <input required type="text" className="w-full bg-[#0a0f1c] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary/50 transition-colors" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300">Email Address</label>
                <input required type="email" className="w-full bg-[#0a0f1c] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary/50 transition-colors" placeholder="john@example.com" />
              </div>
            </div>
          )}

          {/* Scam Details */}
          <div className="space-y-6">
            <h3 className="text-lg font-medium text-white border-b border-white/10 pb-2">Scam Details</h3>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">Type of Scam *</label>
              <select required defaultValue="" className="w-full bg-[#0a0f1c] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary/50 transition-colors appearance-none">
                <option value="" disabled>Select scam type</option>
                <option value="sms">SMS / WhatsApp Message</option>
                <option value="link">Suspicious Link / Phishing</option>
                <option value="job">Fake Job / Internship Offer</option>
                <option value="payment">Payment Fraud / UPI Scam</option>
                <option value="loan">Fake Loan App</option>
                <option value="call">Spam Call / Impersonation</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">Platform/App Used</label>
              <input type="text" className="w-full bg-[#0a0f1c] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary/50 transition-colors" placeholder="e.g., WhatsApp, Telegram, Facebook" />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">Description *</label>
              <textarea required rows={4} className="w-full bg-[#0a0f1c] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary/50 transition-colors resize-none" placeholder="Please describe what happened in detail..."></textarea>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">Upload Evidence (Screenshots)</label>
              <div className="border-2 border-dashed border-white/10 hover:border-primary/30 rounded-xl p-8 text-center transition-colors bg-[#0a0f1c]">
                <Upload className="w-8 h-8 text-gray-400 mx-auto mb-3" />
                <p className="text-sm text-gray-300 mb-1">Click to upload or drag and drop</p>
                <p className="text-xs text-gray-500">PNG, JPG, or PDF (Max 5MB)</p>
                <input type="file" className="hidden" accept="image/*,.pdf" multiple />
              </div>
            </div>
          </div>

          <button 
            type="submit" 
            disabled={isSubmitting}
            className="w-full py-4 bg-primary text-black font-semibold rounded-xl hover:bg-primary-hover transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
          >
            {isSubmitting ? (
              <span className="animate-pulse">Submitting Securely...</span>
            ) : (
              <>
                <Shield className="w-5 h-5" />
                Submit Report
              </>
            )}
          </button>
          
          <div className="flex items-center gap-2 justify-center text-xs text-gray-500 mt-4">
            <AlertCircle className="w-4 h-4" />
            <span>If this is an emergency involving money loss, please call 1930 immediately.</span>
          </div>

        </form>
      </div>
    </div>
  );
}
