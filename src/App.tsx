/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  MapPin, 
  Clock, 
  Calendar, 
  User, 
  Bell, 
  Download, 
  ExternalLink,
  ChevronRight,
  HelpCircle,
  Share2,
  Globe,
  ArrowRight,
  Shield,
  CreditCard,
  Headphones,
  CheckCircle2,
  Lock,
  Sparkles,
  Terminal,
  FileText,
  Music,
  BarChart3,
  Megaphone
} from 'lucide-react';

// Types
type Page = 'home' | 'schedule' | 'dashboard' | 'register';

export default function App() {
  const [activePage, setActivePage] = useState<Page>('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-brand-bg selection:bg-brand-primary selection:text-white">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 px-6 h-16 flex justify-between items-center ${scrolled ? 'bg-[#0A0A0C]/80 backdrop-blur-md border-b border-zinc-800' : 'bg-transparent'}`}>
        <div className="flex items-center gap-10">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActivePage('home')}>
            <div className="w-8 h-8 bg-brand-primary rounded-lg flex items-center justify-center">
              <div className="w-4 h-4 bg-white rounded-sm rotate-45" />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-white font-display">Youth Congress</h1>
          </div>
          <div className="hidden md:flex gap-6">
            {(['home', 'schedule', 'dashboard', 'register'] as Page[]).map((p) => (
              <button
                key={p}
                onClick={() => setActivePage(p)}
                className={`font-display text-sm font-medium transition-all capitalize relative pb-1 ${activePage === p ? 'text-white font-bold' : 'text-zinc-400 hover:text-white'}`}
              >
                {p}
                {activePage === p && (
                  <motion.div layoutId="navline" className="absolute -bottom-1 left-0 w-full h-0.5 bg-brand-primary" />
                )}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="px-4 py-1.5 bg-brand-primary text-white text-sm font-bold rounded-lg border border-indigo-500/20 hover:bg-brand-primary/90 transition-all font-display">
            Sign In
          </button>
        </div>
      </nav>

      <AnimatePresence mode="wait">
        <motion.main
          key={activePage}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
        >
          {activePage === 'home' && <Home onNavigate={setActivePage} />}
          {activePage === 'schedule' && <Schedule />}
          {activePage === 'dashboard' && <Dashboard />}
          {activePage === 'register' && <Register />}
        </motion.main>
      </AnimatePresence>

      {/* Footer */}
      <footer className="bg-brand-bg border-t border-zinc-800 py-16 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-zinc-800 rounded-lg flex items-center justify-center">
               <div className="w-3 h-3 bg-zinc-500 rounded-sm rotate-45" />
            </div>
            <span className="text-lg font-bold text-white tracking-tight font-display">Youth Congress</span>
          </div>
          <nav className="flex flex-wrap justify-center gap-8 text-[10px] font-bold uppercase tracking-widest text-zinc-500">
            <a href="#" className="hover:text-white transition-colors">Privacidade</a>
            <a href="#" className="hover:text-white transition-colors">Termos</a>
            <a href="#" className="hover:text-white transition-colors">Sponsorship</a>
            <a href="#" className="hover:text-white transition-colors">Suporte</a>
          </nav>
          <div className="flex gap-4">
            <button className="w-10 h-10 rounded-xl border border-zinc-800 flex items-center justify-center hover:bg-zinc-900 text-zinc-500 transition-all">
              <Share2 size={16} />
            </button>
            <button className="w-10 h-10 rounded-xl border border-zinc-800 flex items-center justify-center hover:bg-zinc-900 text-zinc-500 transition-all">
              <Globe size={16} />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

// --- Home Component ---
function Home({ onNavigate }: { onNavigate: (p: Page) => void }) {
  return (
    <div>
      {/* Hero */}
      <section className="relative pt-40 pb-20 px-6 min-h-screen flex flex-col items-center justify-center text-center overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full opacity-30 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-primary rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-secondary rounded-full blur-[120px]" />
        </div>

        <div className="z-10 max-w-5xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-bold rounded-full uppercase tracking-[0.2em] mb-6"
          >
            20-22 OUTUBRO 2024
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display text-5xl md:text-7xl lg:text-8xl text-white mb-6 font-bold tracking-tight leading-none"
          >
            Inovação <br /><span className="text-gradient">Modernista 2024</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base md:text-lg text-zinc-400 max-w-xl mx-auto mb-12 font-sans leading-relaxed"
          >
            Um ecossistema visual focado em grids estruturais e alta performance tipográfica para a nova geração de líderes.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-4 gap-4 max-w-md mx-auto mb-16"
          >
            {[
              { val: '12', label: 'DIAS' },
              { val: '08', label: 'HORAS' },
              { val: '45', label: 'MIN' },
              { val: '32', label: 'SEG' },
            ].map((item, i) => (
              <div key={i} className="bento-card p-5 flex flex-col items-center">
                <span className="text-2xl md:text-3xl font-bold text-white">{item.val}</span>
                <span className="text-[9px] font-display font-medium text-zinc-500 tracking-wider mt-1">{item.label}</span>
              </div>
            ))}
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col md:flex-row gap-4 justify-center items-center"
          >
            <button 
              onClick={() => onNavigate('register')}
              className="px-8 py-4 bg-white text-black font-bold rounded-xl text-sm transition-all hover:scale-105 active:scale-95"
            >
              Registrar Agora
            </button>
            <button 
              onClick={() => onNavigate('schedule')}
              className="px-8 py-4 bg-zinc-900 border border-zinc-800 text-white font-bold rounded-xl text-sm transition-all hover:bg-zinc-800"
            >
              Ver Cronograma
            </button>
          </motion.div>
        </div>
      </section>

      {/* Bento Grid Highlights */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-white tracking-tight">O que esperar</h2>
          <p className="text-zinc-500 text-sm mt-2">Destaques exclusivos do Youth Congress 2024</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4">
          <div className="md:col-span-2 md:row-span-2 bento-card p-10 flex flex-col justify-end relative overflow-hidden group min-h-[400px]">
            <img src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&q=80&w=2070" className="absolute inset-0 w-full h-full object-cover opacity-10 group-hover:scale-105 transition-all duration-700 hover:opacity-20" alt="bg" />
            <div className="absolute top-6 left-6">
               <span className="px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-bold rounded-full uppercase tracking-widest">Experiência</span>
            </div>
            <h3 className="text-4xl font-bold text-white mb-4">Louvor Imersivo</h3>
            <p className="text-zinc-400 text-sm max-w-md leading-relaxed">Uma atmosfera imersiva combinando música profética e artes visuais digitais de alta performance.</p>
          </div>

          <div className="md:col-span-1 bento-card p-6 flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <div className="p-2 bg-zinc-800 rounded-lg text-brand-primary">
                <Sparkles size={20} />
              </div>
              <span className="text-emerald-400 text-[10px] font-bold">+100%</span>
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Preachings</h3>
              <p className="text-zinc-500 text-xs mt-1">Impacto espiritual profundo</p>
            </div>
          </div>

          <div className="md:col-span-1 bento-card p-6 flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <div className="p-2 bg-zinc-800 rounded-lg text-brand-secondary">
                <Terminal size={20} />
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Workshops</h3>
              <p className="text-zinc-500 text-xs mt-1">Habilidades para o futuro</p>
            </div>
          </div>

          <div className="md:col-span-2 bento-card p-6 flex flex-col justify-between">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-500">Comunidade Ativa</h3>
              <div className="text-[10px] text-indigo-400 font-bold">+2.000 Membros</div>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex -space-x-3">
                {[1,2,3,4].map(i => (
                  <div key={i} className="h-10 w-10 rounded-full ring-2 ring-zinc-900 bg-brand-surface overflow-hidden border-2 border-zinc-800">
                    <img src={`https://i.pravatar.cc/150?u=${i + 20}`} alt="user" className="w-full h-full object-cover" />
                  </div>
                ))}
                <div className="h-10 w-10 rounded-full ring-2 ring-zinc-900 bg-zinc-800 flex items-center justify-center text-[10px] font-bold text-white">+24</div>
              </div>
              <div className="flex-1 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                <div className="w-2/3 h-full bg-brand-primary" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 mb-20">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden bg-gradient-to-br from-brand-primary via-[#6d28d9] to-brand-secondary shadow-[0_20px_50px_rgba(124,58,237,0.3)]"
        >
          <div className="z-10 relative">
            <h2 className="text-5xl md:text-6xl font-display font-bold text-white mb-8">Faça parte do amanhã.</h2>
            <p className="text-xl text-white/80 max-w-2xl mx-auto mb-12">
              Vagas limitadas para o evento mais esperado do ano. Garanta seu passaporte para uma jornada de inovação e fé.
            </p>
            <button 
              onClick={() => onNavigate('register')}
              className="bg-white text-slate-900 px-12 py-6 rounded-full font-bold text-xl hover:scale-105 transition-all shadow-2xl"
            >
              Registrar Agora
            </button>
          </div>
        </motion.div>
      </section>
    </div>
  );
}

// --- Schedule Component ---
function Schedule() {
  const [activeDay, setActiveDay] = useState(1);

  const items = [
    { time: '09:00', label: 'AO VIVO', title: 'Ética na Era da IA', speaker: 'Dra. Sarah Jenkins', tags: ['Teologia', 'Futuro'], type: 'Sessão Principal', live: true },
    { time: '11:30', label: 'A SEGUIR', title: 'Comunidades no Metaverso', speaker: 'Marcus Reed & Elena Sokolov', tags: ['Liderança', 'Digital'], type: 'Workshop', live: false },
    { time: '13:00', label: '', title: 'Almoço & Networking', speaker: 'Pátio Central', tags: [], type: 'Intervalo', live: false, icon: 'utensils' },
    { time: '15:00', label: '', title: 'Fé Sustentável', speaker: 'Pastor David Kim', tags: ['Ação'], type: 'Sessão Principal', live: false },
  ];

  return (
    <div className="pt-32 pb-32 px-6 max-w-5xl mx-auto">
      <div className="text-center mb-16">
        <span className="font-display text-brand-secondary tracking-widest text-xs font-bold uppercase mb-4 block">Timeline do Evento</span>
        <h1 className="text-5xl font-bold text-white mb-8 tracking-tight">Cronograma</h1>
        <div className="flex flex-wrap justify-center gap-3">
          {['Todos', 'Sessões', 'Workshops', 'Intervalos'].map((cat, i) => (
            <button key={i} className={`px-5 py-2 rounded-xl border text-xs font-bold transition-all ${i === 0 ? 'bg-brand-primary border-brand-primary text-white glow-primary' : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white'}`}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-center gap-8 mb-16 border-b border-zinc-800 font-display text-[10px] font-bold">
        {[1, 2, 3].map(d => (
          <button 
            key={d} 
            onClick={() => setActiveDay(d)}
            className={`pb-4 px-4 transition-all border-b-2 uppercase tracking-widest ${activeDay === d ? 'border-brand-primary text-white' : 'border-transparent text-zinc-500 hover:text-zinc-300'}`}
          >
            DIA 0{d} • {24 + d - 1} OUT
          </button>
        ))}
      </div>

      <div className="space-y-6">
        {items.map((item, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="flex flex-col md:flex-row gap-6"
          >
            <div className="md:w-24 pt-2 shrink-0">
              <span className={`text-2xl font-bold ${item.live ? 'text-brand-secondary' : 'text-white'}`}>{item.time}</span>
              {item.label && <p className="text-[9px] font-bold text-brand-secondary mt-1 tracking-widest uppercase">{item.label}</p>}
            </div>

            <div className={`flex-1 bento-card p-6 md:p-8 flex flex-col md:flex-row justify-between items-center gap-6 ${item.live ? 'ring-1 ring-brand-primary/50 bg-brand-primary/5' : ''}`}>
              <div className="flex items-center gap-6 mr-auto">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${item.icon === 'utensils' ? 'bg-zinc-800 text-zinc-500' : 'bg-zinc-800 border-2 border-zinc-700 overflow-hidden'}`}>
                  {item.icon === 'utensils' ? (
                    <Play size={20} className="rotate-90" />
                  ) : (
                    <img src={`https://i.pravatar.cc/100?u=${i + activeDay + 50}`} alt="speaker" className="w-full h-full object-cover" />
                  )}
                </div>
                <div>
                  <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-1 block">
                    {item.type}
                  </span>
                  <h3 className="text-xl font-bold text-white leading-tight">{item.title}</h3>
                  <p className="text-xs text-zinc-500 font-medium mt-1">{item.speaker}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 shrink-0">
                {item.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-zinc-800 text-zinc-400 rounded-lg text-[9px] font-bold uppercase tracking-wider">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// --- Dashboard Component ---
function Dashboard() {
  return (
    <div className="pt-32 pb-32 px-6 max-w-7xl mx-auto">
      <div className="mb-12">
        <motion.h1 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-4xl md:text-5xl font-bold text-white mb-3 tracking-tight"
        >
          Bem-vindo, Mateus
        </motion.h1>
        <p className="text-zinc-500 text-sm max-w-2xl font-sans leading-relaxed">
          Sua jornada de inovação e fé continua aqui. Confira sua agenda personalizada e materiais exclusivos.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Check-in Card */}
        <div className="md:col-span-1 bento-card p-8 flex flex-col items-center text-center">
          <p className="text-[10px] font-bold text-indigo-400 tracking-widest uppercase mb-6">Digital Access</p>
          <div className="bg-white p-4 rounded-2xl mb-6 shadow-xl">
             <div className="w-40 h-40 bg-slate-100 flex items-center justify-center relative overflow-hidden">
              <div className="grid grid-cols-10 grid-rows-10 w-full h-full p-2 gap-0.5">
                {Array.from({ length: 100 }).map((_, i) => (
                  <div key={i} className={`${Math.random() > 0.6 ? 'bg-zinc-900' : 'bg-transparent'} rounded-[1px]`} />
                ))}
              </div>
            </div>
          </div>
          <h3 className="text-lg font-bold text-white">QR Check-in</h3>
          <p className="text-[10px] text-zinc-500 mt-2 px-4 leading-relaxed">Apresente nos totens de entrada para confirmar presença.</p>
        </div>

        {/* Workshops Card */}
        <div className="md:col-span-3 flex flex-col gap-4">
          <div className="bento-card p-6 md:p-8 flex-1">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xl font-bold text-white tracking-tight">Seus Workshops</h2>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                <span className="text-[10px] font-mono text-emerald-500 uppercase tracking-wider">Status: Online</span>
              </div>
            </div>
            
            <div className="space-y-3">
              {[
                { time: '14:00', cat: 'TECH & FAITH', title: 'IA na Gestão Ministerial', loc: 'Sala 402 • Pr. Daniel Rios', active: false },
                { time: '16:30', cat: 'LEADERSHIP', title: 'Liderança Gen Z: Desafios Digitais', loc: 'Auditório 01 • Dra. Sarah Miller', active: true },
                { time: '09:00', cat: 'CREATIVITY', title: 'Produção de Conteúdo Relevante', loc: 'Sala 105 • Felipe Diniz', active: false },
              ].map((w, i) => (
                <div 
                  key={i} 
                  className={`flex items-center gap-6 p-4 rounded-2xl border transition-all ${w.active ? 'bg-brand-primary border-indigo-400 glow-primary' : 'bg-zinc-900/50 border-zinc-800'}`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${w.active ? 'bg-white text-brand-primary' : 'bg-zinc-800 text-zinc-500'}`}>
                    <span className="text-xs font-bold">{w.time}</span>
                  </div>
                  <div className="flex-1">
                    <span className={`text-[9px] font-bold tracking-widest block uppercase mb-0.5 ${w.active ? 'text-indigo-100' : 'text-indigo-400'}`}>{w.cat}</span>
                    <h4 className={`text-base font-bold ${w.active ? 'text-white' : 'text-white'}`}>{w.title}</h4>
                    <p className={`text-[10px] ${w.active ? 'text-indigo-200' : 'text-zinc-500'}`}>{w.loc}</p>
                  </div>
                  {w.active ? <ArrowRight size={16} /> : <ChevronRight size={16} className="text-zinc-700" />}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Resources Card */}
        <div className="md:col-span-2 bento-card p-8">
           <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-white tracking-tight">Recursos Ativos</h3>
            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">4 Arquivos</span>
          </div>
          <div className="space-y-3">
            {[
              { label: 'Guia do Congressista', icon: FileText },
              { label: 'IA e o Futuro da Igreja', icon: Sparkles },
              { label: 'Playlist Experience', icon: Music },
            ].map((res, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-zinc-900/50 border border-zinc-800 rounded-xl hover:bg-zinc-800 transition-all cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-zinc-800 rounded-lg text-indigo-400"><res.icon size={14} /></div>
                  <span className="text-xs font-medium text-white">{res.label}</span>
                </div>
                <Download size={12} className="text-zinc-600" />
              </div>
            ))}
          </div>
        </div>

        {/* Notifications Card */}
        <div className="md:col-span-2 bento-card p-8 flex flex-col justify-between border-dashed">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-2 h-2 bg-indigo-500 rounded-full" />
            <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-500">Últimos Avisos</h3>
          </div>
          <div className="space-y-4">
             <div className="flex items-start gap-4">
               <div className="mt-1 w-1.5 h-1.5 rounded-full bg-brand-primary shrink-0" />
               <div>
                  <p className="text-[10px] font-bold text-white">Workshop de IA movido para Auditório 02</p>
                  <p className="text-[9px] text-zinc-600 mt-0.5 font-mono">cloud_sync: update_confirmed</p>
               </div>
             </div>
             <div className="flex items-start gap-4">
               <div className="mt-1 w-1.5 h-1.5 rounded-full bg-zinc-700 shrink-0" />
               <div>
                  <p className="text-[10px] text-zinc-400 font-bold">Início do check-in para o dia 03</p>
                  <p className="text-[9px] text-zinc-600 mt-0.5">Finalizado há 2h</p>
               </div>
             </div>
          </div>
          <button className="w-full py-2 bg-white text-black text-[10px] font-bold rounded-lg mt-8 uppercase tracking-widest">Abrir Canal</button>
        </div>
      </div>
    </div>
  );
}

// --- Register Component ---
function Register() {
  const [step, setStep] = useState(1);
  const [selectedPack, setSelectedPack] = useState('experience');

  return (
    <div className="pt-32 pb-32 px-6 max-w-5xl mx-auto">
       <div className="text-center mb-16">
        <span className="font-display text-brand-secondary tracking-widest text-xs font-bold uppercase mb-4 block">INSCRIÇÃO • 2024</span>
        <h1 className="text-4xl font-bold text-white mb-6 tracking-tight">Participe da Revolução</h1>
        <p className="text-zinc-500 text-sm max-w-xl mx-auto font-sans leading-relaxed">
          Garanta seu lugar no maior congresso que une espiritualidade profunda e tecnologia de ponta.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Stepper Side */}
        <div className="lg:col-span-3">
          <div className="flex lg:flex-col gap-6 overflow-x-auto pb-4 lg:pb-0">
            {[
              { num: 1, label: 'Dados' },
              { num: 2, label: 'Pacote' },
              { num: 3, label: 'Checkout' },
            ].map((s) => (
              <div key={s.num} className="flex items-center gap-4 min-w-max">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-sm transition-all ${step === s.num ? 'bg-brand-primary text-white glow-primary scale-110' : 'bg-brand-surface text-zinc-600 border border-zinc-800'}`}>
                  {s.num}
                </div>
                <span className={`font-bold text-[10px] uppercase tracking-widest ${step === s.num ? 'text-white' : 'text-zinc-700'}`}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-9">
          <div className="bento-card p-8 md:p-14 relative overflow-hidden">
             {/* Section 1: Info */}
            <div className="space-y-12">
              <div>
                <h2 className="text-xl font-bold text-white mb-8 flex items-center gap-3">
                  <div className="p-2 bg-zinc-800 rounded-lg text-brand-secondary"><User size={18} /></div>
                  Seus Dados
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {[
                    { label: 'Nome Completo', placeholder: 'Como no seu RG' },
                    { label: 'E-mail', placeholder: 'seu@email.com' },
                    { label: 'WhatsApp', placeholder: '(00) 00000-0000' },
                    { label: 'Instagram', placeholder: '@seuusuario' },
                  ].map((field, i) => (
                    <div key={i} className="flex flex-col gap-2">
                      <label className="text-[10px] font-display font-bold text-slate-500 uppercase tracking-widest">{field.label}</label>
                      <input 
                        type="text" 
                        placeholder={field.placeholder}
                        className="bg-zinc-900 border border-zinc-800 p-4 focus:outline-none focus:border-brand-primary transition-all text-white rounded-xl text-sm placeholder:text-zinc-700 font-sans"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-3">
                  <div className="p-2 bg-zinc-800 rounded-lg text-brand-primary"><Sparkles size={18} /></div>
                  Escolha seu Pacote
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { id: 'experience', title: 'Experience Edition', desc: 'Acesso total às palestras e workshops. Ideal para quem mora na região.', price: '297,00', tag: 'Ticket' },
                    { id: 'immersion', title: 'Full Immersion', desc: 'Hospedagem premium, pensão completa e áreas VIP inclusas.', price: '849,00', tag: 'All-Inclusive' },
                  ].map((pkg) => (
                    <div 
                      key={pkg.id}
                      onClick={() => setSelectedPack(pkg.id)}
                      className={`cursor-pointer p-8 rounded-3xl border-2 transition-all flex flex-col h-full ${selectedPack === pkg.id ? 'bg-indigo-500/5 border-brand-primary glow-primary' : 'bg-zinc-900 border-zinc-800 hover:border-zinc-700'}`}
                    >
                      <div className="flex justify-between items-center mb-6">
                        <span className="text-lg font-bold text-white tracking-tight">{pkg.title}</span>
                        {selectedPack === pkg.id && <div className="w-5 h-5 bg-brand-primary rounded-full flex items-center justify-center text-white"><CheckCircle2 size={12} /></div>}
                      </div>
                      <p className="text-zinc-500 text-xs mb-8 flex-1 leading-relaxed">{pkg.desc}</p>
                      <div className="mt-auto">
                        <div className="text-2xl font-bold text-white tracking-tight">R$ {pkg.price}</div>
                        <span className="mt-2 text-[9px] font-bold text-zinc-600 tracking-widest uppercase">{pkg.tag}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Summary & Button */}
              <div className="pt-10 border-t border-zinc-800 mt-10 flex flex-col md:flex-row justify-between items-center gap-10">
                <div className="text-center md:text-left">
                  <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1">Valor Total</p>
                  <p className="text-4xl font-bold text-white tracking-tighter">
                    R$ {selectedPack === 'experience' ? '297,00' : '849,00'}
                  </p>
                </div>
                <button className="w-full md:w-auto px-10 py-5 bg-white text-black rounded-xl font-bold text-base hover:scale-105 active:scale-95 transition-all shadow-xl flex items-center justify-center gap-3">
                  Confirmar Inscrição <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 opacity-40">
            {[
              { icon: Shield, label: 'Ambiente Seguro' },
              { icon: Sparkles, label: 'Garantia 7 Dias' },
              { icon: CreditCard, label: 'Até 12x Sem Juros' },
              { icon: Headphones, label: 'Suporte 24/7' },
            ].map((trust, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <trust.icon size={20} />
                <span className="text-[10px] font-display font-bold uppercase tracking-widest">{trust.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

