import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import AlbumCard from './components/AlbumCard';
import MusicPlayer from './components/MusicPlayer';
import neonDreamsImg from './assets/neon_dreams.png';
import midnightCityImg from './assets/midnight_city.png';
import cyberHorizonImg from './assets/cyber_horizon.png';
import digitalSoulImg from './assets/digital_soul.png';

const ALBUMS = [
  { id: 1, title: 'Neon Dreams', artist: 'Synthwave Artist', cover: neonDreamsImg },
  { id: 2, title: 'Midnight City', artist: 'Echo Pulse', cover: midnightCityImg },
  { id: 3, title: 'Cyber Horizon', artist: 'Neural Network', cover: cyberHorizonImg },
  { id: 4, title: 'Digital Soul', artist: 'Silicon Valley', cover: digitalSoulImg },
  { id: 5, title: 'Future Funk', artist: 'Retro Wave', cover: neonDreamsImg },
  { id: 6, title: 'Night Drive', artist: 'Vapor Trails', cover: midnightCityImg },
];

function App() {
  const [currentSong, setCurrentSong] = useState(ALBUMS[0]);

  return (
    <div className="flex h-full w-full bg-bg-dark text-white overflow-hidden">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full relative overflow-hidden">
        {/* Background Decorative Glows */}
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-neon-primary/20 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-neon-secondary/10 blur-[100px] rounded-full pointer-events-none" />

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-10 relative z-10">
          <header className="mb-10 flex justify-between items-center">
            <div>
              <h2 className="text-4xl font-bold tracking-tight mb-2">Good afternoon</h2>
              <p className="text-text-dim">Discover new tracks tailored for you.</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full glass flex items-center justify-center cursor-pointer border border-glass-border hover:bg-glass-hover">
                <span className="text-sm font-bold">JD</span>
              </div>
            </div>
          </header>

          <section className="mb-12">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <span className="w-2 h-8 bg-neon-primary rounded-full shadow-lg shadow-neon-primary/50" />
              Featured Albums
            </h3>
            <div className="grid grid-cols-4 gap-6">
              {ALBUMS.map((album) => (
                <AlbumCard 
                  key={album.id} 
                  album={album} 
                  onPlay={setCurrentSong} 
                />
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <span className="w-2 h-8 bg-neon-accent rounded-full shadow-lg shadow-neon-accent/50" />
              Recently Played
            </h3>
            <div className="flex flex-col gap-2">
               {ALBUMS.slice(0, 3).map((album) => (
                 <div key={album.id} className="glass p-3 rounded-xl flex items-center justify-between hover:bg-glass-hover transition-all cursor-pointer group">
                   <div className="flex items-center gap-4">
                     <img src={album.cover} className="w-12 h-12 rounded-lg object-cover" alt="" />
                     <div>
                       <p className="font-medium group-hover:text-neon-primary transition-colors">{album.title}</p>
                       <p className="text-xs text-text-dim">{album.artist}</p>
                     </div>
                   </div>
                   <p className="text-xs text-text-dim mr-4">3:45</p>
                 </div>
               ))}
            </div>
          </section>
        </div>

        {/* Player Bar */}
        <MusicPlayer currentSong={currentSong} />
      </main>
    </div>
  );
}

export default App;
