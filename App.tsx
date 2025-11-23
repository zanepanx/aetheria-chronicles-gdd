import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { Dashboard } from './components/Dashboard';
import { Globe, Users, Gamepad2, PenTool, Menu, BookOpen, Ghost, MessageCircle, Package } from 'lucide-react';
import { Section } from './types';

const SECTIONS: Section[] = [
  { id: 'world', title: 'World & Lore', icon: Globe },
  { id: 'story', title: 'Main Story', icon: BookOpen },
  { id: 'characters', title: 'Characters', icon: Users },
  { id: 'creatures', title: 'Bestiary', icon: Ghost },
  { id: 'npcs', title: 'NPCs', icon: MessageCircle },
  { id: 'items', title: 'Inventory', icon: Package },
  { id: 'systems', title: 'Gameplay Systems', icon: Gamepad2 },
  { id: 'prompts', title: 'Art & AI Prompts', icon: PenTool },
];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('world');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  return (
    <div className="min-h-screen bg-slate-50 flex">
      
      {/* Navigation Sidebar */}
      <Navigation 
        sections={SECTIONS} 
        activeSection={activeSection} 
        setActiveSection={setActiveSection}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      {/* Main Content Wrapper */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Mobile Header */}
        <header className="md:hidden bg-white border-b border-slate-200 p-4 flex items-center justify-between sticky top-0 z-30">
            <div className="flex items-center gap-2">
                 <div className="w-6 h-6 rounded-full bg-gradient-to-br from-emerald-400 to-blue-500" />
                 <h1 className="font-bold text-slate-800">Aetheria</h1>
            </div>
            <button 
                onClick={() => setMobileMenuOpen(true)}
                className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg"
            >
                <Menu size={24} />
            </button>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 p-4 md:p-8 lg:p-12 max-w-7xl mx-auto w-full">
            <Dashboard activeSection={activeSection} />
        </main>

      </div>
    </div>
  );
}