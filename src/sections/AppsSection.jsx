import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Smartphone, QrCode, ExternalLink, Download, X, ZoomIn } from "lucide-react";
import { soundManager } from "../utils/sound";

const appsData = [
  {
    id: "devkrupalens-app",
    name: "DevkrupaLens — Gold Purity Analyzer",
    tagline: "Check Gold Purity with Confidence • Density & Karatage Analyzer",
    badge: "Android App & PWA",
    posterUrl: "/projects/devkrupalens-poster.jpg",
    liveUrl: "https://devkrupalens.vercel.app/",
    accentClass: "border-amber-500/30 hover:border-amber-400/70",
    badgeClass: "bg-amber-500/15 text-amber-300 border-amber-400/30",
    btnClass: "from-amber-400 via-amber-500 to-yellow-500 text-purple-950 border-amber-300",
  },
  {
    id: "hisabsetu-app",
    name: "HisabSetu — Smart Money. Clear Mind.",
    tagline: "Track Your Money, Stay in Control • Expense & Budget Tracker",
    badge: "Android APK & Web",
    posterUrl: "/projects/hisabsetu-poster.jpg",
    liveUrl: "https://hisabsetu.vercel.app/",
    apkUrl: "/downloads/hisabsetu.apk",
    apkName: "HisabSetu.apk",
    accentClass: "border-emerald-500/30 hover:border-emerald-400/70",
    badgeClass: "bg-emerald-500/15 text-emerald-300 border-emerald-400/30",
    btnClass: "from-emerald-400 via-emerald-500 to-teal-500 text-slate-950 border-emerald-300",
  },
];

export function AppsSection() {
  const [zoomedPoster, setZoomedPoster] = useState(null);

  return (
    <section
      id="apps"
      className="py-24 sm:py-32 px-4 sm:px-6 md:px-12 relative bg-[#06021a]/85 backdrop-blur-sm text-white border-t border-b border-purple-500/20"
    >
      {/* Background Glow */}
      <div className="absolute top-1/3 left-1/4 w-[380px] h-[380px] bg-amber-500/10 rounded-full blur-[130px] pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-[380px] h-[380px] bg-emerald-500/10 rounded-full blur-[130px] pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto space-y-12 sm:space-y-16 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-500/20 text-purple-200 border border-purple-400/40 font-mono text-xs font-bold uppercase tracking-widest">
            <Smartphone className="w-3.5 h-3.5 text-amber-400" />
            <span>Mobile Apps // Scan &amp; Download</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-white tracking-tight">
            Apps Built for <span className="gradient-text-cosmic">Real-World Use.</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300 font-sans">
            Scan the QR code on any poster below with your phone camera to download the Android APK directly, or open the web app.
          </p>
        </div>

        {/* Posters Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 items-start">
          {appsData.map((app) => (
            <motion.div
              key={app.id}
              whileHover={{ y: -4 }}
              className={`rounded-3xl bg-[#0f072e]/90 border ${app.accentClass} p-4 sm:p-6 shadow-2xl transition-all duration-300 flex flex-col gap-5`}
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-bold border ${app.badgeClass}`}
                  >
                    <QrCode className="w-3 h-3" />
                    {app.badge}
                  </span>
                  <h3 className="text-lg sm:text-xl font-heading font-extrabold text-white mt-2">
                    {app.name}
                  </h3>
                  <p className="text-xs text-slate-300 mt-0.5">{app.tagline}</p>
                </div>
              </div>

              {/* Poster Image (Clickable to zoom for easy QR scanning) */}
              <div
                onClick={() => {
                  soundManager.playClick();
                  setZoomedPoster(app);
                }}
                onMouseEnter={() => soundManager.playHover()}
                className="relative group rounded-2xl overflow-hidden border border-white/10 bg-black/40 cursor-zoom-in"
                data-cursor="pointer"
                title="Click to zoom poster & scan QR code"
              >
                <img
                  src={app.posterUrl}
                  alt={app.name}
                  className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                  loading="lazy"
                />
                <div className="absolute bottom-3 right-3 px-3 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/20 text-white text-[11px] font-semibold flex items-center gap-1.5 opacity-90 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-3.5 h-3.5 text-amber-400" />
                  <span>Zoom QR</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                {app.apkUrl && (
                  <a
                    href={app.apkUrl}
                    download={app.apkName}
                    onClick={() => soundManager.playClick()}
                    onMouseEnter={() => soundManager.playHover()}
                    className={`flex-1 min-w-[160px] py-3 px-4 rounded-full bg-gradient-to-r ${app.btnClass} border text-xs font-extrabold shadow-lg hover:scale-[1.02] transition-all flex items-center justify-center gap-2`}
                    data-cursor="pointer"
                  >
                    <Download className="w-4 h-4 stroke-[2.5]" />
                    <span>Download APK</span>
                  </a>
                )}

                <a
                  href={app.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundManager.playClick()}
                  onMouseEnter={() => soundManager.playHover()}
                  className="flex-1 min-w-[160px] py-3 px-4 rounded-full bg-[#160b45] hover:bg-[#1e0f5c] border border-purple-400/40 text-purple-100 text-xs font-bold transition-all flex items-center justify-center gap-2"
                  data-cursor="pointer"
                >
                  <ExternalLink className="w-4 h-4 text-purple-300" />
                  <span>Open Web App</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal for Zooming Poster / QR Code */}
      <AnimatePresence>
        {zoomedPoster && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomedPoster(null)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full max-h-[90vh] flex flex-col items-center"
            >
              <button
                onClick={() => setZoomedPoster(null)}
                className="absolute -top-3 -right-3 z-10 p-2 rounded-full bg-purple-600 text-white border border-purple-300 shadow-lg hover:bg-purple-500 transition-colors"
                aria-label="Close zoomed poster"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={zoomedPoster.posterUrl}
                alt={zoomedPoster.name}
                className="w-full max-h-[85vh] object-contain rounded-2xl border border-white/20 shadow-2xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
