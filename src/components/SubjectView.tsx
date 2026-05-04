import { useState, useRef, useEffect } from 'react';
import { Subject, Part } from '../data';
import { ChevronDown, CheckCircle2, Circle, ExternalLink, Star, Pencil, Check, X } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { useProgress } from '../hooks/useProgress';
import { useElios } from '../hooks/useElios';
import { useCustomLinks } from '../hooks/useCustomLinks';

export default function SubjectView({ subject, progress, elios, customLinks }: { subject: Subject, progress: ReturnType<typeof useProgress>, elios: ReturnType<typeof useElios>, customLinks: ReturnType<typeof useCustomLinks> }) {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8 hidden md:flex flex-col border-b border-[#333] pb-6">
        <span className="text-[#E2FF3B] text-xs font-mono tracking-widest uppercase mb-2">Subject Selected</span>
        <h2 className="text-6xl font-black uppercase tracking-tighter leading-none">{subject.name}</h2>
      </div>

      <div className="space-y-6">
        {subject.parts.map((part) => (
          <PartView key={part.id} part={part} progress={progress} elios={elios} customLinks={customLinks} />
        ))}
      </div>
    </div>
  );
}

function PartView({ part, progress, elios, customLinks }: { part: Part, progress: ReturnType<typeof useProgress>, elios: ReturnType<typeof useElios>, customLinks: ReturnType<typeof useCustomLinks> }) {
  return (
    <div className="bg-[#0D0D0D] border border-[#333] overflow-hidden">
      <div className="bg-[#1A1A1A] border-b border-[#333] px-6 py-4">
        <h3 className="font-bold text-[#E2FF3B] uppercase tracking-tight">{part.title}</h3>
      </div>
      <div className="divide-y divide-[#333]">
        {part.chapters?.map((chapter) => (
          <ChapterAccordion key={chapter.id} chapter={chapter} progress={progress} elios={elios} customLinks={customLinks} />
        ))}
        {part.sections?.map((section) => (
          <div key={section.id} className="p-2">
			<SectionRow section={section} progress={progress} elios={elios} customLinks={customLinks} />
		  </div>
        ))}
      </div>
    </div>
  );
}

function ChapterAccordion({ chapter, progress, elios, customLinks }: { chapter: any, progress: ReturnType<typeof useProgress>, elios: ReturnType<typeof useElios>, customLinks: ReturnType<typeof useCustomLinks> }) {
  const [isOpen, setIsOpen] = useState(false);
  const { completedSections } = progress;
  
  const allSections = chapter.sections || [];
  const total = allSections.length;
  // Use unique identifying strings to check completion. 
  // Safety check handling empty chapters:
  const completed = total === 0 ? 0 : allSections.filter((s: any) => completedSections.includes(s.id)).length;
  const isDone = total > 0 ? completed === total : false; // For sections with zero modules, display as regular

  return (
    <div className="">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 flex items-center justify-between hover:bg-[#111] transition-colors text-left"
      >
        <div className="flex items-center gap-4">
          {isDone ? (
            <div className="w-5 h-5 bg-[#E2FF3B] rounded-full shrink-0"></div>
          ) : (
            <div className="w-5 h-5 border-2 border-[#444] rounded-full shrink-0"></div>
          )}
          <div>
            <span className={cn("font-medium", isDone ? "text-[#F5F5F5]" : "text-[#AAA]")}>
              {chapter.title}
            </span>
            {total > 0 && (
              <p className="text-[10px] uppercase font-mono text-[#666] mt-1">
                {completed} / {total} MODULES
              </p>
            )}
          </div>
        </div>
        {total > 0 && (
          <ChevronDown className={cn("w-5 h-5 text-[#666] transition-transform duration-300", isOpen && "rotate-180")} />
        )}
      </button>

      <AnimatePresence initial={false}>
        {isOpen && total > 0 && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-4 pt-1 space-y-1 bg-[#0A0A0A]">
              {chapter.sections?.map((section: any) => (
                <SectionRow key={section.id} section={section} progress={progress} elios={elios} customLinks={customLinks} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SectionRow({ section, progress, elios, customLinks }: { section: any, progress: ReturnType<typeof useProgress>, elios: ReturnType<typeof useElios>, customLinks: ReturnType<typeof useCustomLinks> }) {
  const isCompleted = progress.completedSections.includes(section.id);
  const userCustomUrl = customLinks.links[section.id];
  let defaultUrl = null;
  if (section.id.startsWith('eco')) {
    defaultUrl = "https://app.eliosacademy.com/p/elios_academy_custom_dev/chapter-viewer/64dc9080c21e6327e4c49413";
  } else if (section.id.startsWith('gest')) {
    defaultUrl = "https://app.eliosacademy.com/p/elios_academy_custom_dev/chapter-viewer/64ec730b2e7345fd98785b42";
  } else if (section.id.startsWith('math')) {
    defaultUrl = "https://app.eliosacademy.com/p/elios_academy_custom_dev/chapter-viewer/652517918ca5475e4ce0460e";
  }
  const customUrl = userCustomUrl !== undefined ? userCustomUrl : defaultUrl;
  const [isEditing, setIsEditing] = useState(false);
  const [editUrl, setEditUrl] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditing]);

  const handleSave = () => {
    if (editUrl.trim() !== '') {
      let finalUrl = editUrl.trim();
      if (!finalUrl.startsWith('http://') && !finalUrl.startsWith('https://')) {
        finalUrl = 'https://' + finalUrl;
      }
      customLinks.setLink(section.id, finalUrl);
    } else {
      customLinks.setLink(section.id, "");
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') handleCancel();
  };

  if (isEditing) {
    return (
      <div 
        className="w-full flex items-center gap-4 p-3 bg-[#111] transition-colors text-left border-l-2 border-[#E2FF3B]"
      >
        <div className="flex-1 flex items-center gap-3">
          <input
            ref={inputRef}
            type="url"
            value={editUrl}
            onChange={(e) => setEditUrl(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="https://..."
            className="flex-1 bg-[#1A1A1A] border border-[#333] focus:border-[#E2FF3B] focus:ring-1 focus:ring-[#E2FF3B] outline-none text-[#F5F5F5] text-[11px] font-mono px-3 py-2 rounded uppercase placeholder:normal-case"
          />
          <button 
            onClick={handleSave}
            className="px-4 py-2 bg-[#E2FF3B] text-black hover:bg-white transition-colors text-[10px] uppercase font-bold tracking-widest rounded"
          >
            SAVE
          </button>
          <button 
            onClick={handleCancel}
            className="px-4 py-2 bg-[#333] text-white hover:bg-[#444] transition-colors text-[10px] uppercase font-bold tracking-widest rounded"
          >
            CANCEL
          </button>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="w-full flex items-center gap-4 p-3 hover:bg-[#1A1A1A] transition-colors text-left group border-l-2 border-transparent hover:border-[#E2FF3B]"
    >
      <button 
        onClick={() => progress.toggleSection(section.id, !isCompleted)}
        className="flex-1 flex items-start gap-4 flex-row text-left pr-4"
      >
        <div className="mt-0.5 shrink-0">
          {isCompleted ? (
            <span className="text-[10px] bg-green-900/40 text-green-400 px-1 rounded font-bold uppercase tracking-widest inline-block">DONE</span>
          ) : (
            <span className="text-[10px] text-[#444] uppercase font-mono tracking-widest inline-block">PEND</span>
          )}
        </div>
        <span className={cn("text-sm transition-all", isCompleted ? "text-[#666] line-through" : "text-[#F5F5F5] font-medium")}>
          {section.title}
        </span>
      </button>
      
      {elios.unlocked && (
        <div className="shrink-0 flex items-center gap-2">
          {customUrl ? (
            <a 
              href={customUrl} target="_blank" rel="noopener noreferrer"
              onContextMenu={(e) => {
                e.preventDefault();
                setEditUrl(customUrl || "");
                setIsEditing(true);
              }}
              className="flex items-center justify-center px-4 py-1.5 bg-[#E2FF3B] hover:bg-white text-black rounded text-[10px] uppercase font-bold tracking-widest transition-all"
            >
              Elios
            </a>
          ) : (
            <button
              onClick={(e) => {
                e.preventDefault();
                setEditUrl("");
                setIsEditing(true);
              }}
              className="flex items-center justify-center px-4 py-1.5 bg-[#1A1A1A] hover:bg-[#222] border border-[#333] hover:border-[#E2FF3B] text-[#AAA] hover:text-[#E2FF3B] rounded text-[10px] uppercase font-bold tracking-widest transition-all"
            >
              Elios
            </button>
          )}
        </div>
      )}
    </div>
  );
}
