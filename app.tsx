import { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Passcode from './components/Passcode';
import AskValentine from './components/AskValentine';
import Envelope from './components/Envelope';
import Surprise from './components/Surprise';
import bgMusicFile from './assets/audio/bg-music.mp3';

function App() {
  const [step, setStep] = useState<'passcode' | 'ask' | 'envelope' | 'surprise'>('passcode');
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  useEffect(() => {
    // Try to play music when step changes from passcode (user interaction happened)
    if (step !== 'passcode' && audioRef.current && !isMusicPlaying) {
      audioRef.current.play().then(() => {
        setIsMusicPlaying(true);
      }).catch(e => console.log("Audio play failed:", e));
    }
  }, [step, isMusicPlaying]);

  return (
    <div className="min-h-screen bg-pink-50 overflow-hidden font-sans text-gray-800">
      <audio ref={audioRef} src={bgMusicFile} loop />
      
      <AnimatePresence mode="wait">
        {step === 'passcode' && (
          <motion.div
            key="passcode"
            exit={{ opacity: 0, y: -50 }}
            className="absolute inset-0 z-40"
          >
            <Passcode onCorrect={() => setStep('ask')} />
          </motion.div>
        )}

        {step === 'ask' && (
          <motion.div
            key="ask"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -50 }}
            className="absolute inset-0 z-30"
          >
            <AskValentine onYes={() => setStep('envelope')} />
          </motion.div>
        )}

        {step === 'envelope' && (
          <motion.div
            key="envelope"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="absolute inset-0 z-20 flex items-center justify-center"
          >
            <Envelope onOpen={() => {}} onClose={() => setStep('surprise')} />
          </motion.div>
        )}

        {step === 'surprise' && (
          <motion.div
            key="surprise"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute inset-0 z-10 overflow-y-auto"
          >
            <Surprise />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
