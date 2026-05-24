"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  MessageSquare, Link as LinkIcon, Image as ImageIcon, 
  CreditCard, Briefcase, Landmark, ShieldCheck, 
  AlertTriangle, ShieldAlert, Loader2, Upload,
  X, RefreshCw, Info, AlertCircle, FileWarning, ExternalLink
} from "lucide-react";

interface ScanResult {
  status: "safe" | "suspicious" | "dangerous";
  message: string;
  score: number;
  details?: string[];
  explanation?: string;
  guidance?: string[];
}

export default function ScanToolsPage() {
  const [activeTab, setActiveTab] = useState("message");
  const [inputValue, setInputValue] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [scanStepText, setScanStepText] = useState("");
  
  // Image Upload and Deepfake Scan specific states
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [deepfakePreset, setDeepfakePreset] = useState<"fake" | "real" | "uncertain" | "random">("random");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [scanResult, setScanResult] = useState<null | ScanResult>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragging(true);
    } else if (e.type === "dragleave") {
      setIsDragging(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      handleImageFile(file);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      handleImageFile(file);
    }
  };

  const handleImageFile = (file: File) => {
    const validTypes = ["image/jpeg", "image/png", "image/webp", "image/jpg"];
    if (!validTypes.includes(file.type)) {
      alert("Please upload a JPG, PNG, or WEBP image.");
      return;
    }
    
    setImageFile(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result as string);
    };
    reader.readAsDataURL(file);
    setScanResult(null);
  };

  const handleRemoveImage = () => {
    setImageFile(null);
    setImagePreview(null);
    setScanResult(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleScan = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (activeTab === "image") {
      if (!imagePreview) return;
      setIsScanning(true);
      setScanResult(null);
      
      const steps = [
        "Initializing neural network scanner...",
        "Analyzing facial structures & symmetry...",
        "Checking lighting vectors & shadows...",
        "Scanning compression artifacts...",
        "Evaluating GAN fingerprint match...",
        "Generating final analysis report..."
      ];
      
      let stepIndex = 0;
      setScanStepText(steps[0]);
      
      const interval = setInterval(() => {
        stepIndex++;
        if (stepIndex < steps.length) {
          setScanStepText(steps[stepIndex]);
        }
      }, 500);
      
      setTimeout(() => {
        clearInterval(interval);
        setIsScanning(false);
        
        let outcome = deepfakePreset;
        if (outcome === "random") {
          const rand = Math.random();
          outcome = rand < 0.45 ? "real" : rand < 0.8 ? "fake" : "uncertain";
        }
        
        if (outcome === "fake") {
          const percentage = Math.floor(Math.random() * 23) + 75; // 75% to 97%
          setScanResult({
            status: "dangerous",
            message: "Likely Deepfake",
            score: percentage,
            details: [
              "Facial structure anomalies detected around eyes and mouth",
              "Unnatural specular reflections in pupils",
              "GAN pixel warping signature found in boundary blending",
              "Metadata contains inconsistent camera software profiles"
            ],
            explanation: "Detected facial inconsistencies, unnatural lighting patterns, and artifact blending around boundary edges.",
            guidance: [
              "Do not trust or share this image.",
              "Verify the source and original context before acting."
            ]
          });
        } else if (outcome === "real") {
          const percentage = Math.floor(Math.random() * 18) + 82; // 82% to 99%
          setScanResult({
            status: "safe",
            message: "Likely Real",
            score: percentage,
            details: [
              "Natural dermal texture and skin pore consistency",
              "Coherent shadow casting consistent with light source",
              "No structural manipulations or AI artifacts detected",
              "Valid digital fingerprint and metadata continuity"
            ],
            explanation: "No major manipulation detected. The facial features, texture details, and lighting patterns are consistent with authentic imagery.",
            guidance: [
              "No major manipulation detected.",
              "Still verify context if sensitive or controversial."
            ]
          });
        } else {
          const percentage = Math.floor(Math.random() * 21) + 40; // 40% to 60%
          setScanResult({
            status: "suspicious",
            message: "Uncertain",
            score: percentage,
            details: [
              "Minor artifacts found but could be standard JPEG compression",
              "Poor lighting conditions reduce scan confidence",
              "Low resolution prevents deep neural texture checks",
              "No clear GAN signature detected"
            ],
            explanation: "Results are inconclusive due to low image quality or boundary compression artifacts. Standard compression patterns match some suspicious anomalies.",
            guidance: [
              "Results are inconclusive. Use caution.",
              "Cross-reference this image with trusted news sources."
            ]
          });
        }
      }, 3000);
    } else {
      if (!inputValue.trim()) return;
      
      setIsScanning(true);
      setScanResult(null);

      // Mock AI Scan Delay for text
      setTimeout(() => {
        setIsScanning(false);
        
        if (activeTab === "link") {
          if (inputValue.includes("bit.ly") || inputValue.includes("free") || inputValue.includes("win") || inputValue.includes("gift")) {
            setScanResult({
              status: "dangerous",
              message: "Malicious URL Detected",
              score: 98,
              details: ["URL shortening service used", "Domain flagged in 3 blacklists", "Suspicious keywords found"],
              explanation: "This link exhibits multiple hallmarks of phishing campaigns, including redirection wrappers and high-urgency claim paths.",
              guidance: ["Do not click this link or input credentials.", "Close the tab and delete the message containing this link."]
            });
          } else {
            setScanResult({
              status: "safe",
              message: "No threats found",
              score: 12,
              details: ["SSL Certificate valid", "Domain age > 5 years", "Not found in any blacklist"],
              explanation: "The domain displays normal operational characteristics and has active reputation safety markings.",
              guidance: ["The site appears safe to browse.", "Always double check the address bar before typing passwords."]
            });
          }
        } else if (activeTab === "message") {
          const lowerInput = inputValue.toLowerCase();
          if (lowerInput.includes("otp") || lowerInput.includes("urgent") || lowerInput.includes("bank account") || lowerInput.includes("verify")) {
            setScanResult({
              status: "suspicious",
              message: "Potential Phishing Attempt",
              score: 75,
              details: ["Urgency trigger words detected", "Requesting sensitive info (OTP)"],
              explanation: "The message employs high-pressure language demanding immediate verification details typically associated with social engineering.",
              guidance: ["Do not reply or share OTP details.", "Contact your institution through their official helpline to verify."]
            });
          } else {
            setScanResult({
              status: "safe",
              message: "Message appears normal",
              score: 5,
              details: ["No suspicious patterns found"],
              explanation: "This message contains standard natural language patterns with no urgent CTAs or sensitive credential requests.",
              guidance: ["Message appears safe.", "Be mindful of unexpected links or attachments in future communications."]
            });
          }
        } else {
          setScanResult({
            status: "suspicious",
            message: "Requires manual verification",
            score: 50,
            details: ["AI confidence is low", "Patterns match some known scams"],
            explanation: "Analysis returns mixed parameters. Standard indicators fall within boundary profiles.",
            guidance: ["Handle with caution.", "Cross-reference text with official sources."]
          });
        }
      }, 2000);
    }
  };

  const tabs = [
    { id: "message", name: "Message Scanner", icon: <MessageSquare className="w-4 h-4" /> },
    { id: "link", name: "Link Checker", icon: <LinkIcon className="w-4 h-4" /> },
    { id: "image", name: "Deepfake Detection", icon: <ImageIcon className="w-4 h-4" /> },
    { id: "payment", name: "Payment Fraud", icon: <CreditCard className="w-4 h-4" /> },
    { id: "job", name: "Job Verification", icon: <Briefcase className="w-4 h-4" /> },
    { id: "loan", name: "Loan Risk", icon: <Landmark className="w-4 h-4" /> },
  ];

  // Helper for Circular Progress Circumference
  const radius = 28;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="min-h-screen bg-[#020617] pt-28 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-5xl font-orbitron font-bold text-white mb-4">
            Threat <span className="text-primary">Scanner</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Our AI engine analyzes text, links, images, and data patterns to detect fraud instantly.
            Select a tool below to begin.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 max-w-6xl mx-auto">
          
          {/* Sidebar Tabs */}
          <div className="w-full lg:w-64 shrink-0 flex flex-row lg:flex-col gap-2 overflow-x-auto pb-4 lg:pb-0 scrollbar-hide">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setScanResult(null);
                  setInputValue("");
                  setImageFile(null);
                  setImagePreview(null);
                }}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all whitespace-nowrap text-left ${
                  activeTab === tab.id 
                    ? "bg-primary/10 border border-primary/30 text-primary" 
                    : "bg-white/5 border border-transparent text-gray-400 hover:bg-white/10"
                }`}
              >
                {tab.icon}
                <span className="font-medium text-sm">{tab.name}</span>
              </button>
            ))}
          </div>

          {/* Main Scanner Area */}
          <div className="flex-1">
            <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6 md:p-8 min-h-[400px]">
              
              <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-poppins font-semibold text-white mb-2 flex items-center gap-2">
                    {tabs.find(t => t.id === activeTab)?.icon}
                    {tabs.find(t => t.id === activeTab)?.name}
                  </h2>
                  <p className="text-gray-400 text-sm">
                    {activeTab === "message" && "Paste a suspicious SMS, WhatsApp message, or email."}
                    {activeTab === "link" && "Enter a URL to check if it's safe or a phishing link."}
                    {activeTab === "image" && "Upload an image to detect AI generation or manipulation."}
                    {activeTab === "payment" && "Enter UPI ID or Bank details to check fraud history."}
                    {activeTab === "job" && "Paste a job description to analyze for common scam patterns."}
                    {activeTab === "loan" && "Enter the name of a loan app to check its legitimacy."}
                  </p>
                </div>

                {/* Preset Outcome Selector for Interactive Testing of Deepfake states */}
                {activeTab === "image" && !isScanning && !scanResult && (
                  <div className="flex items-center gap-2 p-2 bg-white/[0.03] border border-white/5 rounded-xl text-xs self-start md:self-center">
                    <span className="text-gray-500 font-medium px-1 flex items-center gap-1">
                      <Info className="w-3.5 h-3.5 text-primary" />
                      Preset Result:
                    </span>
                    <div className="flex gap-1">
                      {(["random", "real", "fake", "uncertain"] as const).map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setDeepfakePreset(preset)}
                          className={`px-2 py-1 rounded-md text-[10px] uppercase font-bold transition-all ${
                            deepfakePreset === preset
                              ? "bg-primary/20 text-primary border border-primary/30"
                              : "text-gray-400 hover:text-white border border-transparent"
                          }`}
                        >
                          {preset}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* IMAGE TAB RENDER PANEL */}
              {activeTab === "image" ? (
                <div className="space-y-6">
                  
                  {/* Form Upload & Preview Area */}
                  {!scanResult && !isScanning && (
                    <div className="space-y-4">
                      {/* Image Preview Block or Drag-and-Drop */}
                      {imagePreview ? (
                        <div className="relative border border-white/10 rounded-xl overflow-hidden bg-[#0a0f1c] p-4 flex flex-col items-center">
                          <div className="relative max-w-md w-full aspect-video md:aspect-[2/1] rounded-lg overflow-hidden border border-white/5 bg-black">
                            <img src={imagePreview} className="w-full h-full object-contain" alt="Uploaded source" />
                            <button
                              type="button"
                              onClick={handleRemoveImage}
                              className="absolute top-2 right-2 p-1.5 bg-black/60 hover:bg-black/90 text-white hover:text-red-400 rounded-full transition-colors"
                              title="Remove image"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                          <div className="mt-3 text-center">
                            <p className="text-sm font-medium text-white max-w-xs truncate mx-auto">
                              {imageFile?.name || "image.jpg"}
                            </p>
                            <p className="text-xs text-gray-500 mt-0.5">
                              Ready for Deepfake analysis
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div
                          onDragEnter={handleDrag}
                          onDragOver={handleDrag}
                          onDragLeave={handleDrag}
                          onDrop={handleDrop}
                          onClick={() => fileInputRef.current?.click()}
                          className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all duration-300 ${
                            isDragging 
                              ? "border-primary bg-primary/5 shadow-[0_0_15px_rgba(0,229,255,0.15)] scale-[0.99]" 
                              : "border-white/10 hover:border-primary/40 bg-[#0a0f1c] hover:bg-[#0c1324]"
                          }`}
                        >
                          <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleFileChange}
                            accept="image/png, image/jpeg, image/jpg, image/webp"
                            className="hidden"
                          />
                          <Upload className="w-10 h-10 text-gray-400 mx-auto mb-4 animate-bounce" />
                          <p className="text-white font-medium mb-1">Drag & drop your image here</p>
                          <p className="text-xs text-gray-500 mb-4">Supports PNG, JPG, JPEG, WEBP files</p>
                          <button
                            type="button"
                            className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-lg text-sm font-medium transition-colors"
                          >
                            Browse Files
                          </button>
                        </div>
                      )}

                      {/* Action Button */}
                      <button
                        type="button"
                        onClick={handleScan}
                        disabled={!imagePreview}
                        className="w-full py-4 bg-primary text-black font-semibold rounded-xl hover:bg-primary-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                      >
                        <ShieldCheck className="w-5 h-5" />
                        Run Deepfake Scan
                      </button>
                    </div>
                  )}

                  {/* SCANNING / LOADER ANIMATION */}
                  {isScanning && (
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-6 rounded-2xl border border-white/5 bg-white/[0.01]">
                      {/* Left: Preview image with laser scanner */}
                      <div className="md:col-span-5 relative aspect-square rounded-xl overflow-hidden bg-black/50 border border-white/10 flex items-center justify-center">
                        {imagePreview && (
                          <img src={imagePreview} className="w-full h-full object-cover opacity-40 blur-[1px]" alt="Scanning" />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
                        
                        {/* Interactive Laser Scanning Line */}
                        <motion.div 
                          className="absolute left-0 right-0 h-1 bg-[#00E5FF] shadow-[0_0_15px_#00E5FF,0_0_30px_#00E5FF,0_0_8px_#fff]"
                          initial={{ top: "0%" }}
                          animate={{ top: "100%" }}
                          transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            repeatType: "reverse",
                            ease: "easeInOut"
                          }}
                        />

                        {/* Scanner Status Overlay */}
                        <div className="absolute bottom-4 left-4 right-4 bg-black/60 border border-white/10 rounded-lg p-2.5 backdrop-blur-md flex items-center gap-2">
                          <Loader2 className="w-4 h-4 text-primary animate-spin shrink-0" />
                          <span className="text-[11px] font-mono text-gray-300 font-medium truncate">{scanStepText}</span>
                        </div>
                      </div>

                      {/* Right: Skeleton Loading card fields */}
                      <div className="md:col-span-7 flex flex-col justify-center space-y-5">
                        <div className="space-y-2">
                          <div className="h-4 w-24 bg-white/10 rounded animate-pulse" />
                          <div className="h-7 w-48 bg-white/10 rounded animate-pulse" />
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="w-16 h-16 rounded-full bg-white/5 border border-white/5 animate-pulse" />
                          <div className="space-y-2 flex-1">
                            <div className="h-4 w-32 bg-white/10 rounded animate-pulse" />
                            <div className="h-3 w-52 bg-white/5 rounded animate-pulse" />
                          </div>
                        </div>
                        <div className="h-[1px] bg-white/5 w-full" />
                        <div className="space-y-2">
                          <div className="h-3 w-full bg-white/5 rounded animate-pulse" />
                          <div className="h-3 w-5/6 bg-white/5 rounded animate-pulse" />
                        </div>
                        <div className="h-16 bg-white/[0.02] border border-white/5 rounded-xl animate-pulse" />
                      </div>
                    </div>
                  )}

                  {/* PREMIUM DETAILED RESULT CARD */}
                  <AnimatePresence>
                    {scanResult && !isScanning && (
                      <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        className="space-y-6"
                      >
                        {/* Result Card Wrapper */}
                        <div 
                          className={`p-6 rounded-2xl border transition-all duration-300 hover:shadow-2xl ${
                            scanResult.status === "safe" 
                              ? "bg-emerald-950/10 border-emerald-500/20 shadow-[0_0_25px_rgba(16,185,129,0.04)] hover:border-emerald-500/40 hover:shadow-[0_0_30px_rgba(16,185,129,0.1)]" 
                              : scanResult.status === "suspicious" 
                              ? "bg-amber-950/10 border-amber-500/20 shadow-[0_0_25px_rgba(245,158,11,0.04)] hover:border-amber-500/40 hover:shadow-[0_0_30px_rgba(245,158,11,0.1)]" 
                              : "bg-red-950/10 border-red-500/20 shadow-[0_0_25px_rgba(239,68,68,0.04)] hover:border-red-500/40 hover:shadow-[0_0_30px_rgba(239,68,68,0.1)]"
                          }`}
                        >
                          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                            
                            {/* Left Column: Image Preview framed with glow border */}
                            <div className="col-span-1 md:col-span-5 relative aspect-square rounded-xl overflow-hidden bg-black border border-white/5">
                              {imagePreview && (
                                <img src={imagePreview} className="w-full h-full object-cover" alt="Scanned file" />
                              )}
                              
                              {/* Overlay Gradient */}
                              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                              
                              {/* Pulsing Status Glow Overlay */}
                              <div className={`absolute inset-0 border-2 rounded-xl pointer-events-none ${
                                scanResult.status === "safe" ? "border-emerald-500/30 animate-[pulse-glow_2s_infinite]" :
                                scanResult.status === "suspicious" ? "border-amber-500/30 animate-[pulse-glow_2s_infinite]" :
                                "border-red-500/30 animate-[pulse-glow_2s_infinite]"
                              }`} />
                            </div>

                            {/* Right Column: Detailed Analysis Metrics */}
                            <div className="col-span-1 md:col-span-7 flex flex-col space-y-5">
                              
                              {/* Status and Color Badge */}
                              <div className="flex items-center justify-between">
                                <div>
                                  <span className="text-[10px] tracking-wider uppercase text-gray-500 font-bold block mb-1">
                                    Analysis Result
                                  </span>
                                  <h3 className={`text-2xl font-black font-orbitron flex items-center gap-2 ${
                                    scanResult.status === "safe" ? "text-emerald-400" :
                                    scanResult.status === "suspicious" ? "text-amber-400" :
                                    "text-red-400"
                                  }`}>
                                    {scanResult.status === "safe" ? (
                                      <>
                                        <ShieldCheck className="w-6 h-6 shrink-0" />
                                        LIKELY REAL
                                      </>
                                    ) : scanResult.status === "suspicious" ? (
                                      <>
                                        <AlertTriangle className="w-6 h-6 shrink-0" />
                                        UNCERTAIN
                                      </>
                                    ) : (
                                      <>
                                        <ShieldAlert className="w-6 h-6 shrink-0" />
                                        LIKELY DEEPFAKE
                                      </>
                                    )}
                                  </h3>
                                </div>

                                {/* Circular SVG Progress Metric */}
                                <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
                                  <svg className="w-16 h-16 transform -rotate-90">
                                    <circle
                                      cx="32"
                                      cy="32"
                                      r={radius}
                                      className="stroke-white/10"
                                      strokeWidth="4"
                                      fill="transparent"
                                    />
                                    <motion.circle
                                      cx="32"
                                      cy="32"
                                      r={radius}
                                      className={
                                        scanResult.status === "safe" ? "stroke-emerald-400" :
                                        scanResult.status === "suspicious" ? "stroke-amber-400" :
                                        "stroke-red-400"
                                      }
                                      strokeWidth="4"
                                      fill="transparent"
                                      strokeDasharray={circumference}
                                      initial={{ strokeDashoffset: circumference }}
                                      animate={{ strokeDashoffset: circumference - (scanResult.score / 100) * circumference }}
                                      transition={{ duration: 1.2, ease: "easeOut" }}
                                      strokeLinecap="round"
                                    />
                                  </svg>
                                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <span className="text-sm font-black text-white font-space">
                                      {scanResult.score}%
                                    </span>
                                  </div>
                                </div>
                              </div>

                              {/* Confidence Message */}
                              <div className="text-sm">
                                <span className="text-[10px] tracking-wider uppercase text-gray-500 font-bold block mb-1">
                                  Confidence Match
                                </span>
                                <p className="text-white font-medium">
                                  {scanResult.status === "dangerous" && "This image shows highly significant signs of manipulation."}
                                  {scanResult.status === "safe" && "This image shows standard biometric markers with zero AI anomalies detected."}
                                  {scanResult.status === "suspicious" && "This image shows ambiguous structures that remain inconclusive."}
                                </p>
                              </div>

                              {/* Divider */}
                              <div className="h-[1px] bg-white/10 w-full" />

                              {/* Simple Explanation Section */}
                              <div>
                                <span className="text-[10px] tracking-wider uppercase text-gray-500 font-bold block mb-1">
                                  Expert Findings
                                </span>
                                <p className="text-gray-300 text-sm leading-relaxed">
                                  {scanResult.explanation}
                                </p>
                              </div>

                              {/* Dynamic Breakdown List */}
                              {scanResult.details && (
                                <div className="space-y-1.5">
                                  <span className="text-[10px] tracking-wider uppercase text-gray-500 font-bold block mb-1">
                                    Structural Breakdown
                                  </span>
                                  {scanResult.details.map((detail, idx) => (
                                    <div key={idx} className="flex items-center gap-2 text-xs text-gray-400">
                                      <div className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                                        scanResult.status === "safe" ? "bg-emerald-400" :
                                        scanResult.status === "suspicious" ? "bg-amber-400" :
                                        "bg-red-400"
                                      }`} />
                                      {detail}
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>

                          </div>

                          {/* USER GUIDANCE PANEL */}
                          {scanResult.guidance && (
                            <div className={`mt-6 p-4 rounded-xl border flex gap-3 ${
                              scanResult.status === "safe" 
                                ? "bg-emerald-500/5 border-emerald-500/10 text-emerald-300"
                                : scanResult.status === "suspicious"
                                ? "bg-amber-500/5 border-amber-500/10 text-amber-300"
                                : "bg-red-500/5 border-red-500/10 text-red-300"
                            }`}>
                              {scanResult.status === "dangerous" ? (
                                <FileWarning className="w-5 h-5 shrink-0" />
                              ) : (
                                <AlertCircle className="w-5 h-5 shrink-0" />
                              )}
                              <div className="text-xs">
                                <span className="font-bold block mb-1 uppercase tracking-wider">Suggested Actions</span>
                                <ul className="list-disc pl-4 space-y-1 text-gray-300">
                                  {scanResult.guidance.map((tip, idx) => (
                                    <li key={idx}>{tip}</li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          )}

                        </div>

                        {/* Reset Scan Trigger */}
                        <div className="flex justify-end gap-3">
                          <button
                            type="button"
                            onClick={handleRemoveImage}
                            className="px-5 py-3 bg-white/5 hover:bg-white/10 text-white rounded-xl text-sm font-semibold transition-colors flex items-center gap-2 border border-white/5"
                          >
                            <RefreshCw className="w-4 h-4" />
                            Scan Another Image
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>
              ) : (
                /* TEXT / LINK SCANNERS PANEL */
                <form onSubmit={handleScan} className="space-y-4">
                  <textarea
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder={
                      activeTab === "link" ? "https://example.com/login..." : 
                      activeTab === "payment" ? "Enter UPI ID (e.g., name@bank)..." :
                      "Paste content here to scan..."
                    }
                    className={`w-full bg-[#0a0f1c] border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-primary/50 transition-colors resize-none ${
                      activeTab === "link" || activeTab === "payment" || activeTab === "loan" ? "h-16 py-5" : "h-40"
                    }`}
                  />
                  
                  <button
                    type="submit"
                    disabled={isScanning || !inputValue.trim()}
                    className="w-full py-4 bg-primary text-black font-semibold rounded-xl hover:bg-primary-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isScanning ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Analyzing with AI Engine...
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="w-5 h-5" />
                        Run Security Scan
                      </>
                    )}
                  </button>
                </form>
              )}

              {/* Text / Link Scan Results Area */}
              {activeTab !== "image" && (
                <AnimatePresence>
                  {scanResult && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-8 pt-8 border-t border-white/10"
                    >
                      <div className={`p-6 rounded-2xl border ${
                        scanResult.status === "safe" ? "bg-green-500/10 border-green-500/30" :
                        scanResult.status === "suspicious" ? "bg-yellow-500/10 border-yellow-500/30" :
                        "bg-red-500/10 border-red-500/30"
                      }`}>
                        <div className="flex items-start justify-between mb-6">
                          <div className="flex items-center gap-3">
                            {scanResult.status === "safe" ? (
                              <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center text-green-400">
                                <ShieldCheck className="w-6 h-6" />
                              </div>
                            ) : scanResult.status === "suspicious" ? (
                              <div className="w-12 h-12 rounded-full bg-yellow-500/20 flex items-center justify-center text-yellow-400">
                                <AlertTriangle className="w-6 h-6" />
                              </div>
                            ) : (
                              <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center text-red-400">
                                <ShieldAlert className="w-6 h-6" />
                              </div>
                            )}
                            <div>
                              <h3 className={`text-xl font-bold ${
                                scanResult.status === "safe" ? "text-green-400" :
                                scanResult.status === "suspicious" ? "text-yellow-400" :
                                "text-red-400"
                              }`}>
                                {scanResult.message}
                              </h3>
                              <p className="text-sm text-gray-400 font-mono">Confidence Score: {scanResult.score}%</p>
                            </div>
                          </div>
                        </div>

                        {scanResult.explanation && (
                          <div className="mb-4">
                            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">Details:</h4>
                            <p className="text-sm text-gray-300 leading-relaxed">{scanResult.explanation}</p>
                          </div>
                        )}

                        {scanResult.details && (
                          <div className="space-y-2 mt-4">
                            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Analysis Breakdown:</h4>
                            {scanResult.details.map((detail, idx) => (
                              <div key={idx} className="flex items-center gap-2 text-sm text-gray-300">
                                <div className={`w-1.5 h-1.5 rounded-full ${
                                  scanResult.status === "safe" ? "bg-green-400" :
                                  scanResult.status === "suspicious" ? "bg-yellow-400" :
                                  "bg-red-400"
                                }`} />
                                {detail}
                              </div>
                            ))}
                          </div>
                        )}

                        {scanResult.guidance && (
                          <div className="mt-4 p-3 bg-white/[0.03] border border-white/5 rounded-lg text-xs text-gray-400 space-y-1">
                            <span className="font-bold text-gray-200 block uppercase tracking-wider">Suggested Actions:</span>
                            {scanResult.guidance.map((tip, idx) => (
                              <p key={idx}>• {tip}</p>
                            ))}
                          </div>
                        )}

                        {scanResult.status !== "safe" && (
                          <div className="mt-6 flex gap-3">
                            <button className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg text-sm font-medium transition-colors">
                              Report False Positive
                            </button>
                            <button className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg text-sm font-medium transition-colors border border-red-500/20">
                              Block Source
                            </button>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              )}

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

