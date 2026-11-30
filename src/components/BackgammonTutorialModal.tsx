import React, { useState } from 'react';
import boardArt from '../assets/images/board_open_exact_walnut_lion_sun_1792324299531.jpg';
import checkersArt from '../assets/images/checkers_gold_silver_lion_1791747212473.jpg';
import diceArt from '../assets/images/dice_royal_collection_set_1791747679078.jpg';

interface BackgammonTutorialModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const lessons = [
  { number: '01', title: 'The board and setup', body: 'The board has 24 points. Each player starts with 15 checkers and moves them toward their own home board.' },
  { number: '02', title: 'Rolling and moving', body: 'Roll two dice. Each die gives a separate move. You may use both dice with one checker only when the resulting moves are legal.' },
  { number: '03', title: 'Making a point', body: 'Two or more checkers on a point form a made point. Your opponent cannot land on that point.' },
  { number: '04', title: 'Hitting and entering', body: 'A single checker is a blot. Landing on an opposing blot sends it to the bar. A checker on the bar must re-enter before other checkers can move.' },
  { number: '05', title: 'Bearing off', body: 'When all 15 of your checkers are in your home board, use the dice to bear them off. The first player to remove all checkers wins.' },
  { number: '06', title: 'Build a strategy', body: 'Protect blots, build connected made points, avoid leaving unnecessary gaps and think about your opponent’s next roll.' },
];

export function BackgammonTutorialModal({ isOpen, onClose }: BackgammonTutorialModalProps) {
  const [activeLesson, setActiveLesson] = useState(0);
  if (!isOpen) return null;
  const lesson = lessons[activeLesson];
  const visual = activeLesson === 1 ? diceArt : activeLesson === 2 || activeLesson === 3 ? checkersArt : boardArt;
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-[#020711]/95 p-0 backdrop-blur-xl sm:p-4">
      <section role="dialog" aria-modal="true" aria-labelledby="tutorial-title" className="flex h-[100dvh] w-full max-w-2xl flex-col overflow-hidden border border-white/10 bg-[#081522] text-[#f5ead4] shadow-2xl sm:h-[min(90dvh,820px)] sm:rounded-3xl">
        <header className="flex shrink-0 items-center justify-between border-b border-white/10 px-5 pb-4 pt-[max(16px,env(safe-area-inset-top))] sm:px-7 sm:pt-6">
          <div><p className="text-[9px] font-bold tracking-[.3em] text-[#d7b66d]">ROYAL TRAINING</p><h2 id="tutorial-title" className="mt-1 text-xl font-black tracking-wide">TRAINING TABLE</h2><p className="mt-1 text-xs text-slate-400"></p></div>
          <button type="button" onClick={onClose} aria-label="Close tutorial" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-xl text-slate-300">×</button>
        </header>
        <main className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-4 sm:p-6">
          <div className="relative min-h-[220px] flex-1 overflow-hidden rounded-[24px] border border-[#d7b66d]/35 bg-[#07111b] shadow-[0_20px_50px_rgba(0,0,0,.45)]">
            <img src={visual} alt="" className="absolute inset-0 h-full w-full object-cover" />
            <span className="absolute inset-0 bg-gradient-to-t from-[#030914] via-[#030914]/25 to-transparent" />
            <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/40 px-3 py-1 font-cinzel text-[9px] tracking-[.2em] text-white/85">LESSON {lesson.number} / 06</span>
            <div className="absolute bottom-5 left-5 right-5"><h3 className="font-cinzel text-xl font-black text-[#fff0ce]">{lesson.title}</h3><p className="mt-2 max-w-xl text-sm leading-relaxed text-white/85">{lesson.body}</p></div>
          </div>
          <div className="flex items-center justify-center gap-2">
            {lessons.map((item, index) => <button key={item.number} type="button" onClick={() => setActiveLesson(index)} aria-label={`Lesson ${index + 1}`} className={`h-2.5 rounded-full transition-all ${index === activeLesson ? 'w-8 bg-[#e6c77f]' : 'w-2.5 bg-white/25'}`} />)}
          </div>
        </main>
        <footer className="flex shrink-0 items-center gap-3 border-t border-white/10 p-4">
          <button type="button" onClick={() => setActiveLesson(index => Math.max(0, index - 1))} disabled={activeLesson === 0} className="h-11 w-14 rounded-xl border border-white/15 bg-white/5 text-xl text-[#f0d18b] disabled:opacity-30">‹</button>
          <button type="button" onClick={() => activeLesson === lessons.length - 1 ? onClose() : setActiveLesson(index => index + 1)} className="min-h-11 flex-1 rounded-xl bg-[#c49a4b] px-4 py-3 text-sm font-bold text-[#171006]">{activeLesson === lessons.length - 1 ? 'FINISH' : 'NEXT LESSON'}</button>
        </footer>
      </section>
    </div>
  );
}
