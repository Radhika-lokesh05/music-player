import React from 'react';
import { Home, Search, Library, Compass, Heart, PlusCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const Sidebar = () => {
  const menuItems = [
    { icon: <Home size={20} />, label: 'Home', active: true },
    { icon: <Compass size={20} />, label: 'Discover', active: false },
    { icon: <Search size={20} />, label: 'Search', active: false },
    { icon: <Library size={20} />, label: 'Library', active: false },
  ];

  const playlistItems = [
    { icon: <PlusCircle size={20} />, label: 'Create Playlist' },
    { icon: <Heart size={20} />, label: 'Liked Songs' },
  ];

  return (
    <div className="w-64 h-full glass border-r border-glass-border flex flex-col p-6 gap-8">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-primary to-neon-secondary flex items-center justify-center shadow-lg shadow-neon/20">
          <Library className="text-white" size={24} />
        </div>
        <h1 className="text-xl font-bold tracking-tight neon-text uppercase">Neonic</h1>
      </div>

      <nav className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          {menuItems.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ x: 5 }}
              className={`flex items-center gap-4 px-4 py-3 rounded-xl cursor-pointer transition-all ${
                item.active 
                  ? 'bg-neon-primary/20 text-neon-primary border border-neon-primary/30' 
                  : 'text-text-dim hover:bg-glass-hover hover:text-white'
              }`}
            >
              {item.icon}
              <span className="font-medium">{item.label}</span>
            </motion.div>
          ))}
        </div>

        <div className="w-full h-px bg-glass-border mx-auto" />

        <div className="flex flex-col gap-2">
          {playlistItems.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ x: 5 }}
              className="flex items-center gap-4 px-4 py-3 rounded-xl cursor-pointer text-text-dim hover:bg-glass-hover hover:text-white transition-all"
            >
              {item.icon}
              <span className="font-medium">{item.label}</span>
            </motion.div>
          ))}
        </div>
      </nav>

      <div className="mt-auto p-4 rounded-2xl bg-gradient-to-br from-neon-primary/10 to-transparent border border-neon-primary/20">
        <p className="text-xs text-text-dim mb-2 uppercase tracking-widest font-semibold">Pro Plan</p>
        <p className="text-sm font-medium mb-3">Upgrade for high fidelity audio.</p>
        <button className="w-full py-2 bg-neon-primary text-white text-xs font-bold rounded-lg hover:bg-neon-primary/80 transition-colors shadow-lg shadow-neon-primary/20">
          Go Premium
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
