import { useState, useRef } from 'react';
import FifaCard from './components/FifaCard';

export default function App() {
  const [windows, setWindows] = useState({
    welcome: { open: true, x: 280, y: 60, z: 1 },
    squad: { open: false, x: 320, y: 100, z: 0 },
    tactics: { open: false, x: 360, y: 140, z: 0 },
    stats: { open: false, x: 300, y: 80, z: 0 },
    contact: { open: false, x: 340, y: 120, z: 0 },
  });
  const [topZ, setTopZ] = useState(2);

  const bringToFront = (id) => {
    setWindows(w => ({ ...w, [id]: { ...w[id], z: topZ } }));
    setTopZ(z => z + 1);
  };

  const startDrag = (e, id) => {
    if (e.target.closest('button')) return;
    bringToFront(id);
    const rect = e.currentTarget.getBoundingClientRect();
    const offsetX = e.clientX - rect.left;
    const offsetY = e.clientY - rect.top;
    
    const onMove = (e) => {
      setWindows(w => ({
        ...w,
        [id]: { ...w[id], x: e.clientX - offsetX, y: e.clientY - offsetY }
      }));
    };
    const onUp = () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseup', onUp);
    };
    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', onUp);
  };

  const toggleWindow = (id) => {
    if (!windows[id].open) bringToFront(id);
    setWindows(w => ({ ...w, [id]: { ...w[id], open: !w[id].open } }));
  };

  const Window = ({ id, title, children, width = 420 }) => {
    if (!windows[id].open) return null;
    return (
      <div
        className="absolute bg-green-950 border border-green-700 shadow-2xl"
        style={{ left: windows[id].x, top: windows[id].y, zIndex: windows[id].z, width }}
        onMouseDown={() => bringToFront(id)}
      >
        <div
          className="flex items-center justify-between px-2 py-1 bg-gradient-to-r from-green-800 to-green-900 cursor-move select-none"
          onMouseDown={(e) => startDrag(e, id)}
        >
          <span className="text-green-300 text-xs font-mono tracking-wide">{title}</span>
          <button 
            onMouseDown={(e) => e.stopPropagation()}
            onClick={(e) => { e.stopPropagation(); setWindows(w => ({ ...w, [id]: { ...w[id], open: false } })); }} 
            className="w-4 h-4 bg-red-800 hover:bg-red-700 text-red-300 text-xs flex items-center justify-center"
          >×</button>
        </div>
        <div className="p-4 text-green-100 text-sm font-mono">{children}</div>
      </div>
    );
  };

  const SidebarItem = ({ id, icon, label }) => (
    <button
      onClick={() => toggleWindow(id)}
      className={`flex flex-col items-center gap-1 p-2 rounded hover:bg-green-900/50 transition-colors ${windows[id].open ? 'bg-green-900/30' : ''}`}
    >
      <span className="text-xl">{icon}</span>
      <span className="text-xs text-green-300 font-mono text-center leading-tight">{label}</span>
    </button>
  );

  return (
    <div className="h-screen bg-green-950 relative overflow-hidden select-none" style={{
      backgroundImage: `
        linear-gradient(rgba(34,197,94,0.03) 1px, transparent 1px),
        linear-gradient(90deg, rgba(34,197,94,0.03) 1px, transparent 1px)
      `,
      backgroundSize: '20px 20px'
    }}>
      {/* Pitch markings watermark */}
      <div className="absolute inset-0 pointer-events-none opacity-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border border-green-500 rounded-full" />
        <div className="absolute top-1/2 left-0 right-0 h-px bg-green-500" />
      </div>

      {/* FIFA Card */}
      <FifaCard />

      {/* Sidebar */}
      <div className="absolute left-0 top-0 bottom-0 w-20 bg-green-950/80 border-r border-green-800 flex flex-col py-4 gap-2 z-50">
        <SidebarItem id="welcome" icon="⚽" label="welcome" />
        <SidebarItem id="squad" icon="👤" label="squad" />
        <SidebarItem id="tactics" icon="📋" label="work" />
        <SidebarItem id="stats" icon="📊" label="stats" />
        <SidebarItem id="contact" icon="✉️" label="contact" />
        
        <div className="mt-auto px-2">
          <div className="text-xs text-green-700 font-mono text-center">
            v25.01
          </div>
        </div>
      </div>

      {/* Top bar */}
      <div className="absolute top-0 left-20 right-0 h-8 bg-green-900/50 border-b border-green-800 flex items-center justify-between px-4 z-40">
        <span className="text-green-400 text-xs font-mono">Anshuman Mahalley</span>
        <span className="text-green-600 text-xs font-mono">2025/26 Season • Los Angeles, CA</span>
      </div>

      {/* Windows */}
      <div className="absolute inset-0 pt-8 pl-20">
        <Window id="welcome" title="C://welcome.exe">
          <div className="space-y-4">
            <div className="text-green-400 text-lg">Welcome, gaffer.</div>
            <p className="text-green-300/80 leading-relaxed">
              I'm <span className="text-green-400">Anshuman Mahalley</span> — Product Manager building data platforms and AI tools.
            </p>
            <p className="text-green-300/80 leading-relaxed">
              Currently at TIXR (Series A). Pursuing MS Applied Statistics at UCLA with a focus on Generative AI.
            </p>
            <div className="pt-4 border-t border-green-800">
              <div className="text-green-600 text-xs mb-2">// interests.config</div>
              <div className="flex flex-wrap gap-2">
                {['Chelsea FC', 'Espresso', 'Piano', 'Fantasy Fiction'].map(t => (
                  <span key={t} className="px-2 py-1 bg-green-900 text-green-400 text-xs">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </Window>

        <Window id="squad" title="C://squad_profile.dat" width={380}>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-green-900 border border-green-700 flex items-center justify-center text-2xl">AM</div>
              <div>
                <div className="text-green-400 text-lg">Anshuman Mahalley</div>
                <div className="text-green-600 text-xs">PRODUCT MANAGER</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-green-900/50 p-2">
                <div className="text-green-600">Location</div>
                <div className="text-green-300">Los Angeles, CA</div>
              </div>
              <div className="bg-green-900/50 p-2">
                <div className="text-green-600">Education</div>
                <div className="text-green-300">UCLA • MS Stats</div>
              </div>
              <div className="bg-green-900/50 p-2">
                <div className="text-green-600">Current Club</div>
                <div className="text-green-300">TIXR</div>
              </div>
              <div className="bg-green-900/50 p-2">
                <div className="text-green-600">GPA</div>
                <div className="text-green-300">3.96 / 4.0</div>
              </div>
            </div>
            <div className="text-xs text-green-600">
              // skills.array<br/>
              <span className="text-green-400">Python, SQL, LLMs, Figma, JIRA</span>
            </div>
          </div>
        </Window>

        <Window id="tactics" title="C://career_history.log" width={460}>
          <div className="space-y-3 max-h-72 overflow-y-auto">
            {[
              { role: 'Product Manager', club: 'TIXR', years: '2024-Present', note: 'Membership Benefits launch, RAG Text-to-SQL app' },
              { role: 'Product Manager', club: 'ZoomInfo', years: '2023-2024', note: 'Data Platform, A/B testing infrastructure' },
              { role: 'Product Analyst', club: 'ZoomInfo', years: '2021-2022', note: 'Post-acquisition data integration' },
            ].map((job, i) => (
              <div key={i} className="bg-green-900/30 border-l-2 border-green-600 p-3">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="text-green-400">{job.role}</div>
                    <div className="text-green-600 text-xs">{job.club}</div>
                  </div>
                  <div className="text-green-700 text-xs">{job.years}</div>
                </div>
                <div className="text-green-300/70 text-xs mt-2">{job.note}</div>
              </div>
            ))}
          </div>
        </Window>

        <Window id="stats" title="C://performance_metrics.csv" width={340}>
          <div className="space-y-3">
            <div className="text-green-600 text-xs mb-2">// career_stats</div>
            {[
              { stat: 'Profiles Managed', val: '600M+' },
              { stat: 'Data Points/Day', val: '1.5B+' },
              { stat: 'Team Adoption', val: '65%' },
              { stat: 'Cost Savings', val: '$50K/yr' },
              { stat: 'Cycle Time Reduction', val: 'Months → 1 Week' },
            ].map((s, i) => (
              <div key={i} className="flex justify-between items-center py-1 border-b border-green-900">
                <span className="text-green-400 text-sm">{s.stat}</span>
                <span className="text-green-300 font-bold">{s.val}</span>
              </div>
            ))}
          </div>
        </Window>

        <Window id="contact" title="C://send_message.exe" width={320}>
          <div className="space-y-4">
            <p className="text-green-300/80 text-sm">
              Want to chat? Send me a message.
            </p>
            <div className="space-y-2">
              <a href="mailto:mahalleyanshuman@gmail.com" className="block bg-green-900 hover:bg-green-800 p-2 text-green-400 text-sm transition-colors">
                → mahalleyanshuman@gmail.com
              </a>
              <a href="https://linkedin.com/in/anshumahalley" className="block bg-green-900 hover:bg-green-800 p-2 text-green-400 text-sm transition-colors">
                → linkedin.com/in/anshumahalley
              </a>
            </div>
            <div className="text-green-700 text-xs pt-2">
              Press any link to connect...
            </div>
          </div>
        </Window>
      </div>

      {/* Taskbar */}
      <div className="absolute bottom-0 left-0 right-0 h-8 bg-green-900 border-t border-green-700 flex items-center px-2 gap-1 z-50">
        {Object.entries(windows).filter(([_, w]) => w.open).map(([id, _]) => (
          <button
            key={id}
            onClick={() => bringToFront(id)}
            className="px-3 py-1 bg-green-800 hover:bg-green-700 text-green-300 text-xs font-mono"
          >
            {id}
          </button>
        ))}
        <div className="ml-auto text-green-600 text-xs font-mono">
          {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </div>
  );
}
