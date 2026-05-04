import { useState } from 'react';
import { subjects } from '../data';
import { useProgress } from '../hooks/useProgress';
import { useElios } from '../hooks/useElios';
import { useCustomLinks } from '../hooks/useCustomLinks';
import SubjectView from './SubjectView';
import { BookOpen, LogOut, CheckCircle2, Menu, X, Lock, Unlock, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export default function Dashboard({ currentUser, onLogout }: { currentUser: any, onLogout: () => void }) {
  const [activeSubject, setActiveSubject] = useState(subjects[0].id);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showEliosModal, setShowEliosModal] = useState(false);
  const [eliosInput, setEliosInput] = useState('');
  const [eliosError, setEliosError] = useState(false);
  
  const progress = useProgress();
  const elios = useElios();
  const customLinks = useCustomLinks();

  if (!progress.loaded || !elios.loaded) return <div className="min-h-screen bg-[#0A0A0A]" />;

  const currentSubject = subjects.find(s => s.id === activeSubject) || subjects[0];

  const handleEliosSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (elios.unlock(eliosInput)) {
      setShowEliosModal(false);
      setEliosInput('');
    } else {
      setEliosError(true);
      setTimeout(() => setEliosError(false), 500);
    }
  };

  const getSubjectProgress = (subjectId: string) => {
    const sj = subjects.find(s => s.id === subjectId)!;
    let total = 0;
    let done = 0;
    
    sj.parts.forEach(p => {
      p.chapters?.forEach(c => {
        c.sections?.forEach(s => {
          total++;
          if (progress.completedSections.includes(s.id)) done++;
        });
      });
      p.sections?.forEach(s => {
        total++;
        if (progress.completedSections.includes(s.id)) done++;
      });
    });

    return { total, done, percent: total > 0 ? (done / total) * 100 : 0 };
  };

  const SidebarContent = () => (
    <>
      <div className="p-6 border-b border-[#333] flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-none bg-[#E2FF3B] flex items-center justify-center">
            <BookOpen className="w-4 h-4 text-black" />
          </div>
          <span className="font-black uppercase tracking-tighter text-2xl">Bac <span className="text-[#E2FF3B]">26</span></span>
        </div>
        <button className="md:hidden p-2 -mr-2 text-[#666]" onClick={() => setMobileMenuOpen(false)}>
          <X className="w-5 h-5" />
        </button>
      </div>
      
      {/* User Profile Section */}
      <div className="p-4 border-b border-[#333] shrink-0">
        <div className="flex items-center gap-3">
          {currentUser.pictureUrl ? (
            <img src={currentUser.pictureUrl} alt={currentUser.name} className="w-10 h-10 object-cover border border-[#333]" />
          ) : (
            <div className="w-10 h-10 bg-[#222] border border-[#333] flex items-center justify-center text-xs font-mono">
              USER
            </div>
          )}
          <div className="overflow-hidden">
            <h3 className="font-bold uppercase tracking-tight truncate text-sm">{currentUser.name}</h3>
            <p className="text-[10px] text-[#666] font-mono truncate">{currentUser.email}</p>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-1 flex-1 overflow-y-auto">
        <p className="px-3 pb-4 pt-2 text-[10px] font-bold text-[#666] uppercase tracking-widest">Disciplines</p>
        <div className="space-y-2">
          {subjects.map(subject => {
            const { percent, total } = getSubjectProgress(subject.id);
            const isActive = activeSubject === subject.id;
            return (
              <button
                key={subject.id}
                onClick={() => {
                  setActiveSubject(subject.id);
                  setMobileMenuOpen(false);
                }}
                className={cn(
                  "w-full flex flex-col gap-3 p-4 text-left transition-all border",
                  isActive ? "bg-[#1A1A1A] border-[#E2FF3B]" : "hover:bg-[#111] border-transparent text-[#aaa]"
                )}
              >
                <div className="flex items-center justify-between w-full">
                  <span className={cn("font-bold uppercase tracking-tight", isActive && "text-[#E2FF3B]")}>{subject.name}</span>
                  {percent === 100 && total > 0 && <CheckCircle2 className="w-4 h-4 text-[#E2FF3B]" />}
                </div>
                <div className="w-full bg-[#333] h-1 overflow-hidden">
                  <div 
                    className={cn("h-full transition-all duration-500", percent === 100 ? "bg-green-500" : "bg-[#E2FF3B]")} 
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </button>
            )
          })}
        </div>
      </div>

      <div className="mt-auto p-4 border-t border-[#333] shrink-0">
        <button
          onClick={() => {
            if (elios.unlocked) {
              elios.lock();
            } else {
              setShowEliosModal(true);
            }
          }}
          className={cn(
            "flex items-center gap-3 w-full p-4 text-xs font-mono uppercase transition-colors mb-2",
            elios.unlocked ? "text-[#E2FF3B] hover:bg-[#111]" : "text-[#666] hover:text-[#F5F5F5] hover:bg-[#111]"
          )}
        >
          {elios.unlocked ? <Unlock className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
          <span>{elios.unlocked ? "Elios Mode Enabled" : "Unlock Elios"}</span>
        </button>
        <button 
          onClick={onLogout}
          className="flex items-center gap-3 w-full p-4 text-xs font-mono uppercase text-[#666] hover:text-[#F5F5F5] transition-colors hover:bg-[#111]"
        >
          <LogOut className="w-5 h-5" />
          <span>Lock Session</span>
        </button>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F5F5F5] font-sans md:flex selection:bg-[#E2FF3B] selection:text-black">
      {/* Mobile Topbar */}
      <div className="md:hidden bg-[#0A0A0A] border-b border-[#333] px-4 py-4 flex items-center justify-between sticky top-0 z-20">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 bg-[#E2FF3B] flex items-center justify-center">
            <BookOpen className="w-3.5 h-3.5 text-black" />
          </div>
          <span className="font-black uppercase tracking-tight text-[#F5F5F5]">{currentSubject.name}</span>
        </div>
        <button 
          onClick={() => setMobileMenuOpen(true)}
          className="p-2 -mr-2 text-[#F5F5F5] hover:bg-[#111]"
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile menu blackout */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileMenuOpen(false)}
            className="md:hidden fixed inset-0 bg-[#0A0A0A]/80 backdrop-blur-sm z-30"
          />
        )}
      </AnimatePresence>

      {/* Elios Modal */}
      <AnimatePresence>
        {showEliosModal && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowEliosModal(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            >
              <motion.div 
                initial={{ scale: 0.95, opacity: 0, y: 10 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 10 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-sm bg-[#0D0D0D] border border-[#333] p-8 shadow-2xl relative"
              >
                <div className="mb-8">
                  <span className="text-[#E2FF3B] text-[10px] font-mono tracking-widest uppercase mb-2 block">Secure Access</span>
                  <h3 className="text-3xl font-black uppercase tracking-tighter leading-none mb-2">Elios Mode</h3>
                  <p className="text-[#666] font-mono text-[11px] uppercase tracking-wider">Enter your ELIOS access key.</p>
                </div>
                
                <motion.form 
                  animate={eliosError ? { x: [-10, 10, -10, 10, 0] } : {}}
                  transition={{ duration: 0.4 }}
                  onSubmit={handleEliosSubmit} 
                  className="relative group mt-8"
                >
                  <input
                    type="password"
                    value={eliosInput}
                    onChange={(e) => setEliosInput(e.target.value)}
                    placeholder="ACCESS KEY"
                    className={cn(
                      "w-full px-6 py-4 bg-[#1A1A1A] border text-lg uppercase tracking-wider font-mono placeholder:text-[#444] transition-all outline-none",
                      eliosError ? "border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500 text-red-500" : "border-[#333] focus:border-[#E2FF3B] focus:ring-1 focus:ring-[#E2FF3B] text-white"
                    )}
                    autoFocus
                  />
                  <button 
                    type="submit"
                    className="absolute right-2 top-2 bottom-2 px-6 bg-[#E2FF3B] hover:bg-white text-black font-black uppercase text-sm tracking-tighter transition-colors flex items-center justify-center"
                  >
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </motion.form>
                
                <button 
                  onClick={() => setShowEliosModal(false)}
                  className="absolute top-4 right-4 text-[#666] hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <div className={cn(
        "fixed inset-y-0 left-0 z-40 w-[280px] bg-[#0A0A0A] border-r border-[#333] flex flex-col transition-transform duration-300 md:translate-x-0 shadow-2xl md:shadow-none",
        mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <SidebarContent />
      </div>

      {/* Main content */}
      <div className="md:pl-[280px] flex-1 flex flex-col min-h-screen">
        <div className="flex-1 p-4 md:p-10 max-w-4xl mx-auto w-full pb-20">
          <SubjectView key={currentSubject.id} subject={currentSubject} progress={progress} elios={elios} customLinks={customLinks} />
        </div>
      </div>
    </div>
  )
}
