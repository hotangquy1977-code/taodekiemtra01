import React, { useState } from 'react';
import { VOCABULARY_LIST } from '../data/unit1Data';
import { Volume2, ChevronLeft, ChevronRight, RotateCw, Sparkles, CheckCircle2 } from 'lucide-react';
import {
  playGrandCorrectSound,
  playGentleEncouragementSound,
  triggerConfettiExplosion
} from '../utils/audioAndFx';

export const FlashcardsTab: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const currentVocab = VOCABULARY_LIST[currentIndex];

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % VOCABULARY_LIST.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + VOCABULARY_LIST.length) % VOCABULARY_LIST.length);
  };

  const handleSpeak = (word: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(word);
      utterance.lang = 'en-US';
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleMasteredWord = (e: React.MouseEvent) => {
    e.stopPropagation();
    playGrandCorrectSound();
    triggerConfettiExplosion();
  };

  return (
    <div className="space-y-8 animate-fadeIn max-w-3xl mx-auto">
      <div className="text-center bg-gradient-to-r from-blue-600 via-sky-500 to-blue-700 text-white p-6 sm:p-8 rounded-3xl shadow-xl border-2 border-orange-400">
        <span className="bg-orange-500 text-white text-xs font-black px-3 py-1 rounded-full uppercase border border-orange-300">
          Thẻ Từ Vựng Thông Minh
        </span>
        <h2 className="text-2xl sm:text-3xl font-black text-white mt-2">FLASHCARDS TỪ VỰNG UNIT 1</h2>
        <p className="text-xs sm:text-sm text-sky-100 mt-1">Nhấn vào thẻ để lật mặt sau xem nghĩa tiếng Việt & ví dụ minh họa.</p>
      </div>

      {/* Flashcard Area */}
      <div
        onClick={() => setIsFlipped(!isFlipped)}
        className="cursor-pointer min-h-[340px] bg-white border-2 border-blue-200 rounded-3xl p-8 shadow-xl hover:shadow-2xl hover:border-orange-400 transition-all duration-300 relative flex flex-col justify-between"
      >
        <div className="flex justify-between items-center text-xs font-bold text-slate-500 border-b border-blue-100 pb-3">
          <span className="bg-blue-100 text-blue-900 px-3 py-1 rounded-full font-black">THẺ {currentIndex + 1} / {VOCABULARY_LIST.length}</span>
          <span className="flex items-center gap-1.5 text-orange-600 font-black">
            <RotateCw className="w-4 h-4" /> {isFlipped ? 'Mặt sau (Tiếng Việt)' : 'Mặt trước (Tiếng Anh)'}
          </span>
        </div>

        {!isFlipped ? (
          <div className="text-center my-auto space-y-4">
            <h3 className="text-3xl sm:text-4xl font-black text-blue-900 tracking-tight">{currentVocab.word}</h3>
            <div className="flex items-center justify-center gap-3 text-slate-600 font-mono text-base">
              <span>{currentVocab.phonetic}</span>
              <button
                onClick={(e) => handleSpeak(currentVocab.word, e)}
                className="p-2 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-all shadow-md"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </div>
            <span className="inline-block bg-orange-500 text-white font-black text-xs px-3 py-1 rounded-full border border-orange-300">
              {currentVocab.partOfSpeech}
            </span>
          </div>
        ) : (
          <div className="text-center my-auto space-y-4">
            <h4 className="text-2xl font-black text-orange-600">{currentVocab.meaningVi}</h4>
            <div className="bg-sky-50/70 p-4 sm:p-5 rounded-2xl border border-sky-200 text-xs sm:text-sm text-slate-800 space-y-1.5 text-left">
              <p><strong>Ví dụ:</strong> {currentVocab.exampleEn}</p>
              <p className="text-blue-800 font-semibold italic">👉 {currentVocab.exampleVi}</p>
            </div>
            <button
              onClick={handleMasteredWord}
              className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-black px-4 py-2 rounded-xl text-xs shadow-md transition-all border border-emerald-300"
            >
              <CheckCircle2 className="w-4 h-4" /> Đã thuộc từ này (Bắn pháo hoa 🎉)
            </button>
          </div>
        )}

        <div className="text-center text-[11px] text-slate-400 border-t border-blue-100 pt-3 font-semibold">
          Chạm/Click vào thẻ để {isFlipped ? 'quay lại từ tiếng Anh' : 'xem nghĩa tiếng Việt'}
        </div>
      </div>

      {/* Navigation buttons */}
      <div className="flex items-center justify-between">
        <button
          onClick={handlePrev}
          className="flex items-center gap-1.5 bg-white border-2 border-blue-200 text-blue-900 hover:bg-blue-50 font-black px-6 py-3 rounded-2xl text-xs shadow-sm transition-all"
        >
          <ChevronLeft className="w-4 h-4" /> Từ trước
        </button>
        <span className="text-xs font-black text-slate-600 bg-sky-100 px-3 py-1 rounded-full border border-sky-200">
          {currentIndex + 1} / {VOCABULARY_LIST.length}
        </span>
        <button
          onClick={handleNext}
          className="flex items-center gap-1.5 bg-orange-500 hover:bg-orange-600 text-white font-black px-6 py-3 rounded-2xl text-xs shadow-lg border border-orange-300 transition-all"
        >
          Từ tiếp <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
