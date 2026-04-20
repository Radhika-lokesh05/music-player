import React from 'react';
import { Play } from 'lucide-react';
import { motion } from 'framer-motion';

const AlbumCard = ({ album, onPlay }) => {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="glass p-4 rounded-2xl cursor-pointer group hover:bg-glass-hover transition-all"
    >
      <div className="relative aspect-square mb-4 rounded-xl overflow-hidden shadow-2xl">
        <img 
          src={album.cover} 
          alt={album.title} 
          className="w-full h-full object-cover transition-transform group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.stopPropagation();
              onPlay(album);
            }}
            className="w-14 h-14 bg-neon-primary rounded-full flex items-center justify-center shadow-lg shadow-neon-primary/40 text-white"
          >
            <Play size={28} fill="currentColor" />
          </motion.button>
        </div>
      </div>
      <h3 className="font-bold text-white mb-1 truncate">{album.title}</h3>
      <p className="text-sm text-text-dim truncate">{album.artist}</p>
    </motion.div>
  );
};

export default AlbumCard;
