import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen() {
  const [show, setShow] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(() => setShow(false), 400);
          return 100;
        }
        return p + 2;
      });
    }, 20);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-background"
        >
          {/* Background orbs */}
          <div className="bg-blob w-80 h-80 bg-blue-100 top-0 left-0 fixed" />
          <div className="bg-blob w-80 h-80 bg-purple-100 bottom-0 right-0 fixed" />

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center gap-8"
          >
            {/* Logo / Initials */}
            <div className="relative">
              <div className="w-24 h-24 rounded-2xl glass gradient-border flex items-center justify-center">
                <span className="text-3xl font-bold gradient-text font-mono">PJ</span>
              </div>
              <div className="absolute -inset-2 rounded-2xl border border-blue-200 animate-pulse" />
            </div>

            <div className="text-center">
              <h1 className="text-2xl font-bold text-slate-800 mb-1">Paul Jake Yuson</h1>
              <p className="text-slate-500 text-sm">Loading portfolio...</p>
            </div>

            {/* Progress bar */}
            <div className="w-64">
              <div className="flex justify-between text-xs text-slate-500 mb-2">
                <span>Loading</span>
                <span>{progress}%</span>
              </div>
              <div className="progress-bar">
                <motion.div
                  className="progress-fill"
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.05 }}
                />
              </div>
            </div>

            {/* Spinner */}
            <div className="loader-ring" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
