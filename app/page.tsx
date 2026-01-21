"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Confetti from 'react-confetti';

// --- ASSETS ---
const ASSETS = {
  bgWood: "https://images.unsplash.com/photo-1626229789381-80c10b65671d?q=80&w=2000&auto=format&fit=crop",
  bgSky: "https://images.unsplash.com/photo-1496347312911-3965582f8087?q=80&w=2000&auto=format&fit=crop",
  bird: "https://cdn-icons-png.flaticon.com/512/3062/3062634.png",
  boy: "https://api.dicebear.com/7.x/adventurer/svg?seed=Felix",
  girl: "https://api.dicebear.com/7.x/adventurer/svg?seed=Sophie",
  audio: "https://assets.mixkit.co/music/preview/mixkit-dreaming-big-31.mp3"
};

function LoveLetterApp() {
  const searchParams = useSearchParams();
  const toParam = searchParams.get("to");
  const fromParam = searchParams.get("from");
  const msgParam = searchParams.get("msg");

  const isReceiverMode = toParam && fromParam && msgParam;

  if (isReceiverMode) {
    return <ReceiverView to={toParam} from={fromParam} msg={msgParam} />;
  }

  return <SenderView />;
}

// --- RECEIVER COMPONENT ---
function ReceiverView({ to, from, msg }: { to: string; from: string; msg: string }) {
  const [stage, setStage] = useState<'arrival' | 'revelation' | 'connection'>('arrival');
  const [showConfetti, setShowConfetti] = useState(false);
  const [audio] = useState<HTMLAudioElement | null>(typeof Audio !== "undefined" ? new Audio(ASSETS.audio) : null);

  useEffect(() => {
    if (stage === 'revelation') {
      setShowConfetti(true);
      if (audio) {
        audio.volume = 0.5;
        audio.loop = true;
        audio.play().catch(e => console.log("Audio play warning:", e));
      }

      const timer = setTimeout(() => setStage('connection'), 2000);
      const confettiTimer = setTimeout(() => setShowConfetti(false), 8000);
      return () => { clearTimeout(timer); clearTimeout(confettiTimer); };
    }
  }, [stage, audio]);

  const handleOpen = () => setStage('revelation');

  return (
    <div className="relative min-h-screen overflow-hidden font-sans text-stone-800">
      {/* Background Pan Zoom Animation */}
      <motion.div 
        initial={{ scale: 1.1 }}
        animate={{ scale: 1, x: [-20, 0, -20] }}
        transition={{ scale: { duration: 10, ease: "linear" }, x: { duration: 20, repeat: Infinity, ease: "linear" } }}
        className="absolute inset-0 z-0"
      >
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${ASSETS.bgSky})` }}
        />
        <div className="absolute inset-0 bg-white/10 backdrop-blur-[1px]" />
      </motion.div>

      {showConfetti && <Confetti recycle={false} numberOfPieces={400} colors={['#FFC0CB', '#FF69B4', '#FFD700', '#FFF']} />}

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4">
        <AnimatePresence mode="wait">
          
          {/* STAGE A: ARRIVAL */}
          {stage === 'arrival' && (
            <motion.div 
              key="arrival"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, filter: "blur(10px)" }}
              transition={{ duration: 0.8 }}
              className="flex flex-col items-center justify-center group cursor-pointer"
              onClick={handleOpen}
            >
              <div className="relative">
                {/* Floating Bird */}
                <motion.img 
                  src={ASSETS.bird}
                  alt="Cute Bird"
                  className="w-24 h-24 absolute -top-16 left-1/2 transform -translate-x-1/2 z-20 drop-shadow-lg"
                  animate={{ y: [0, -15, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                />
                
                {/* Envelope */}
                <motion.div 
                  whileHover={{ scale: 1.05, rotate: 2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-72 h-48 bg-cream-yellow rounded-xl shadow-2xl flex items-center justify-center border-4 border-white/80 relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-white/20" />
                  <div className="z-10 text-6xl drop-shadow-md">💌</div>
                  {/* CSS Triangle Flap */}
                  <div className="absolute top-0 left-0 w-0 h-0 border-l-[140px] border-l-transparent border-t-[100px] border-t-rose-pink/20 border-r-[140px] border-r-transparent pointer-events-none"></div>
                </motion.div>
              </div>

              <motion.div 
                className="mt-10 bg-white/40 backdrop-blur-md px-6 py-4 rounded-full border border-white/50 shadow-lg text-center"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <h1 className="font-display text-4xl text-rose-600 drop-shadow-sm mb-1">
                 Delivery for {to}
                </h1>
                <p className="text-stone-600 font-bold animate-pulse text-sm uppercase tracking-widest">
                  Tap to Open
                </p>
              </motion.div>
            </motion.div>
          )}

          {/* STAGE B: REVELATION (Bird flies away) */}
          {stage === 'revelation' && (
             <motion.div 
               key="revelation"
               className="pointer-events-none absolute inset-0 flex items-center justify-center"
             >
               <motion.img 
                 src={ASSETS.bird} 
                 className="w-32 h-32 absolute z-50"
                 initial={{ x: 0, y: 0, scale: 1 }}
                 animate={{ x: 300, y: -400, scale: 0.5, opacity: 0 }}
                 transition={{ duration: 1.5, ease: "circIn" }}
               />
             </motion.div>
          )}

          {/* STAGE C: CONNECTION */}
          {stage === 'connection' && (
            <motion.div 
              key="connection"
              className="w-full max-w-lg"
              initial={{ scale: 0.9, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 120, damping: 20 }}
            >
              {/* Glassmorphism Card */}
              <div className="bg-white/60 backdrop-blur-xl border border-white/60 rounded-3xl p-8 shadow-2xl text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-rose-300 via-pink-300 to-rose-300" />
                
                {/* Couple Avatars */}
                <div className="flex justify-center items-end -space-x-4 mb-6">
                  <motion.img 
                    src={ASSETS.boy} 
                    className="w-28 h-28 drop-shadow-lg z-10"
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  />
                  <motion.img 
                    src={ASSETS.girl} 
                    className="w-28 h-28 drop-shadow-lg z-20"
                    initial={{ x: 50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                  />
                </div>

                {/* Message */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                >
                  <h2 className="font-display text-3xl text-rose-600 mb-6 leading-relaxed whitespace-pre-wrap">
                    "{msg}"
                  </h2>
                  <p className="text-right text-stone-500 font-bold font-display text-xl border-t-2 border-rose-100/50 inline-block pt-2 px-4">
                    With Love, {from}
                  </p>
                </motion.div>

                {/* Action Button */}
                <div className="mt-8">
                  <a 
                    href="/" 
                    className="inline-flex items-center gap-2 bg-rose-500 hover:bg-rose-600 text-white font-bold py-3 px-8 rounded-full shadow-lg transform transition hover:scale-105 active:scale-95"
                  >
                    <span>Send Love Back</span>
                    <span>✨</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
}

// --- SENDER COMPONENT ---
function SenderView() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ to: "", from: "", msg: "" });
  const [generatedLink, setGeneratedLink] = useState("");

  const handleSeal = () => {
    if (!formData.to || !formData.from || !formData.msg) return;
    const params = new URLSearchParams(formData);
    setGeneratedLink(`${window.location.origin}/?${params.toString()}`);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedLink);
    alert("Copied! Share the magic link! 💌");
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center font-sans">
      {/* Wood Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{ backgroundImage: `url(${ASSETS.bgWood})` }}
      />
      <div className="absolute inset-0 bg-black/40 z-0 backdrop-blur-[0.5px]" />

      {/* Main CTA */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 text-center"
      >
        <div className="mb-6 relative inline-block">
          <motion.img 
            src={ASSETS.bird} 
            className="w-32 h-32 mx-auto drop-shadow-2xl"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
        
        <h1 className="font-display text-6xl text-white mb-2 drop-shadow-lg tracking-wider">
          Love Bird
        </h1>
        <p className="text-white/80 text-lg mb-8 font-light tracking-wide">
          Send a magical message to someone special.
        </p>

        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-white/20 hover:bg-white/30 backdrop-blur-md text-white border border-white/50 font-display font-bold text-2xl px-12 py-5 rounded-2xl shadow-2xl transform transition hover:scale-105 active:scale-95 group"
        >
          Send a Love Letter
          <span className="ml-3 inline-block transition-transform group-hover:translate-x-1">💌</span>
        </button>
      </motion.div>

      {/* Magic Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsModalOpen(false)}
            />
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white/90 backdrop-blur-xl w-full max-w-lg rounded-3xl shadow-2xl border border-white/50 p-8 relative z-10"
            >
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center bg-gray-100 rounded-full hover:bg-rose-100 text-gray-500 hover:text-rose-500 transition"
              >
                ✕
              </button>

              <h2 className="font-display text-4xl text-stone-800 text-center mb-8 border-b border-stone-200 pb-4">
                Compose Letter
              </h2>

              {!generatedLink ? (
                <div className="space-y-5">
                  <div>
                    <label className="block text-stone-500 font-bold mb-1 text-sm uppercase tracking-wider">To</label>
                    <input
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-rose-400 focus:bg-white transition"
                      placeholder="Their Name"
                      value={formData.to}
                      onChange={e => setFormData({...formData, to: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-stone-500 font-bold mb-1 text-sm uppercase tracking-wider">From</label>
                    <input
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-rose-400 focus:bg-white transition"
                      placeholder="Your Name"
                      value={formData.from}
                      onChange={e => setFormData({...formData, from: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-stone-500 font-bold mb-1 text-sm uppercase tracking-wider">Message</label>
                    <textarea
                      rows={4}
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-rose-400 focus:bg-white transition resize-none"
                      placeholder="Write something sweet..."
                      value={formData.msg}
                      onChange={e => setFormData({...formData, msg: e.target.value})}
                    />
                  </div>
                  <button
                    onClick={handleSeal}
                    disabled={!formData.to || !formData.from || !formData.msg}
                    className="w-full bg-rose-500 hover:bg-rose-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl shadow-lg mt-2 transition transform active:scale-[0.98]"
                  >
                    Seal Letter ✨
                  </button>
                </div>
              ) : (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-6">
                  <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl shadow-inner">
                    ✔
                  </div>
                  <h3 className="text-2xl font-bold text-stone-700 mb-2">Letter Sealed!</h3>
                  <p className="text-stone-500 mb-6">Your magic link is ready to share.</p>
                  
                  <div className="bg-stone-100 p-4 rounded-xl break-all text-xs font-mono text-stone-600 mb-6 border border-stone-200 select-all">
                    {generatedLink}
                  </div>
                  
                  <button
                    onClick={copyToClipboard}
                    className="w-full bg-stone-800 hover:bg-black text-white font-bold py-4 rounded-xl shadow-lg transition"
                  >
                    Copy Link 🔗
                  </button>
                  <button 
                    onClick={() => setGeneratedLink("")}
                    className="mt-4 text-stone-400 text-sm hover:text-stone-600 underline"
                  >
                    Write another
                  </button>
                </motion.div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<div className="flex h-screen items-center justify-center text-rose-300">Loading magic...</div>}>
      <LoveLetterApp />
    </Suspense>
  );
}
