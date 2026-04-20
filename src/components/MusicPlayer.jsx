import React, { useState, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Repeat, Shuffle, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const MusicPlayer = ({ currentSong }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [time, setTime] = useState(0);

  useEffect(() => {
    let interval;
    if (isPlaying && progress < 100) {
      interval = setInterval(() => {
        setProgress((prev) => Math.min(prev + 0.5, 100));
        setTime((prev) => prev + 1);
      }, 1000);
    } else if (progress >= 100) {
      setIsPlaying(false);
    }
    return () => clearInterval(interval);
  }, [isPlaying, progress]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="h-24 glass border-t border-glass-border px-8 flex items-center justify-between">
      {/* Song Info */}
      <div className="flex items-center gap-4 w-1/4">
        <motion.div 
          animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="w-14 h-14 rounded-full overflow-hidden border-2 border-neon-primary/30 shadow-lg shadow-neon-primary/20"
        >
          <img src={currentSong.cover} alt="" className="w-full h-full object-cover" />
        </motion.div>
        <div className="overflow-hidden">
          <h4 className="font-bold text-white truncate">{currentSong.title}</h4>
          <p className="text-xs text-text-dim truncate">{currentSong.artist}</p>
        </div>
      </div>

      {/* Controls & Progress */}
      <div className="flex flex-col items-center gap-2 flex-1 max-w-2xl">
        <div className="flex items-center gap-6">
          <button className="text-text-dim hover:text-white transition-colors"><Shuffle size={18} /></button>
          <button className="text-text-dim hover:text-white transition-colors"><SkipBack size={22} fill="currentColor" /></button>
          
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center shadow-xl"
          >
            {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
          </motion.button>

          <button className="text-text-dim hover:text-white transition-colors"><SkipForward size={22} fill="currentColor" /></button>
          <button className="text-text-dim hover:text-white transition-colors"><Repeat size={18} /></button>
        </div>

        <div className="w-full flex items-center gap-3">
          <span className="text-[10px] text-text-dim font-mono w-10 text-right">{formatTime(time)}</span>
          <div className="flex-1 h-1 bg-glass-border rounded-full overflow-hidden relative group cursor-pointer">
            <motion.div 
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-neon-primary to-neon-secondary shadow-[0_0_10px_rgba(191,90,242,0.5)]"
              animate={{ width: `${progress}%` }}
              transition={{ ease: "linear" }}
            />
          </div>
          <span className="text-[10px] text-text-dim font-mono w-10">3:45</span>
        </div>
      </div>

      {/* Volume & Extras */}
      <div className="flex items-center justify-end gap-4 w-1/4">
        <Volume2 size={18} className="text-text-dim" />
        <div className="w-24 h-1 bg-glass-border rounded-full relative">
          <div className="absolute top-0 left-0 h-full w-2/3 bg-white/50 rounded-full" />
        </div>
      </div>
    </div>
  );
};

export default MusicPlayer;
