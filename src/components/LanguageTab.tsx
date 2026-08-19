import React, { useState } from 'react';
import { PRONUNCIATION_SOUNDS, VOCABULARY_LIST, GRAMMAR_EXPLANATION } from '../data/unit1Data';
import { Volume2, Check, X, Sparkles, BookOpen, Layers, Play } from 'lucide-react';
import {
  playGrandCorrectSound,
  playGentleEncouragementSound,
  triggerConfettiExplosion
} from '../utils/audioAndFx';

interface LanguageTabProps {
  onCompleteActivity: (activityId: string) => void;
}

export const LanguageTab: React.FC<LanguageTabProps> = ({ onCompleteActivity }) => {
  // Vocabulary matching state
  const [vocabAnswers, setVocabAnswers] = useState<{ [key: string]: string }>({});
  const [vocabSubmitted, setVocabSubmitted] = useState(false);

  // Grammar exercise 1 state
  const [grammarEx1Answers, setGrammarEx1Answers] = useState<{ [key: number]: string }>({});
  const [grammarEx1Submitted, setGrammarEx1Submitted] = useState(false);

  // Grammar exercise 2 state
  const [grammarEx2Answers, setGrammarEx2Answers] = useState<{ [key: number]: string }>({});
  const [grammarEx2Submitted, setGrammarEx2Submitted] = useState(false);

  const handleSpeak = (word: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(word);
      utterance.lang = 'en-US';
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  const vocabMatchingPairs = [
    { num: '1', word: 'breadwinner', correctDef: 'b', textDef: 'someone who earns money to support their family' },
    { num: '2', word: 'housework', correctDef: 'd', textDef: 'work around the house such as cooking, cleaning or washing clothes' },
    { num: '3', word: 'groceries', correctDef: 'e', textDef: 'food and other goods sold at a shop or a supermarket' },
    { num: '4', word: 'homemaker', correctDef: 'a', textDef: 'a person who manages a home and often raises children instead of earning money' },
    { num: '5', word: 'heavy lifting', correctDef: 'c', textDef: 'picking up and carrying heavy objects' },
  ];

  const grammarEx1Questions = [
    { id: 1, text: '1. Mrs Lan usually _____ in her family.', options: ['does the cooking', 'is doing the cooking'], correct: 'does the cooking', exp: "Thói quen 'usually' -> dùng Hiện tại đơn 'does the cooking'." },
    { id: 2, text: "2. I'm afraid he can't answer the phone now. He _____ out the rubbish.", options: ['puts', 'is putting'], correct: 'is putting', exp: "Có 'now' -> diễn tả hành động đang diễn ra -> 'is putting'." },
    { id: 3, text: '3. He _____ the house every day.', options: ['cleans', 'is cleaning'], correct: 'cleans', exp: "Lặp lại hàng ngày 'every day' -> Hiện tại đơn 'cleans'." },
    { id: 4, text: "4. My sister can't do any housework today. She _____ for her exams.", options: ['studies', 'is studying'], correct: 'is studying', exp: "Hôm nay 'today' đang bận ôn thi -> Hiện tại tiếp diễn 'is studying'." },
    { id: 5, text: '5. My mother _____ the laundry twice a week.', options: ['does', 'is doing'], correct: 'does', exp: "Tần suất 'twice a week' -> Hiện tại đơn 'does'." },
  ];

  const grammarEx2Questions = [
    { id: 1, prompt: 'Every day, she (1. do) _____ most of the housework.', correct: 'does', exp: 'Thói quen hàng ngày -> does.' },
    { id: 2, prompt: "So Mrs Lam (2. not do) _____ any housework today.", correct: 'is not doing', exp: 'Sự việc đặc biệt hôm nay -> is not doing.' },
    { id: 3, prompt: 'At the moment, she (3. watch) _____ her favourite TV programme.', correct: 'is watching', exp: 'Có "At the moment" -> is watching.' },
    { id: 4, prompt: 'Her children (4. do) _____ the cooking...', correct: 'are doing', exp: 'Chủ ngữ số nhiều children đang làm lúc này -> are doing.' },
    { id: 5, prompt: '... and her husband (5. tidy up) _____ the house.', correct: 'is tidying up', exp: 'Chồng đang dọn dẹp -> is tidying up.' },
    { id: 6, prompt: 'Everybody (6. try) _____ hard to make it a special day for Mrs Lam.', correct: 'is trying', exp: 'Mọi người đang cố gắng -> is trying.' },
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Pronunciation Card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="bg-amber-500 text-slate-950 text-xs font-bold px-2.5 py-1 rounded-full uppercase">
            Phần II - Trang 9
          </span>
          <h2 className="text-xl font-bold text-slate-900">PRONUNCIATION: /br/, /kr/, and /tr/</h2>
        </div>
        <p className="text-xs text-slate-500 mb-6">
          Học cách phát âm 3 phụ âm kép (consonant blends): <strong>/br/</strong>, <strong>/kr/</strong>, và <strong>/tr/</strong>. Nhấn vào các từ để nghe âm đọc mẫu.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PRONUNCIATION_SOUNDS.map((item, idx) => (
            <div key={idx} className="bg-slate-50 border border-slate-200 rounded-xl p-5 text-center hover:border-amber-400 transition-all">
              <div className="inline-block bg-amber-500 text-slate-950 font-black text-lg px-4 py-1.5 rounded-xl mb-4 shadow-sm">
                {item.sound}
              </div>
              <div className="space-y-2">
                {item.words.map((w, wIdx) => (
                  <button
                    key={wIdx}
                    onClick={() => handleSpeak(w)}
                    className="w-full flex items-center justify-between px-3.5 py-2 bg-white rounded-lg border border-slate-200 text-slate-800 font-semibold text-sm hover:bg-amber-50 hover:text-amber-700 transition-colors"
                  >
                    <span>{w}</span>
                    <Volume2 className="w-4 h-4 text-slate-400 group-hover:text-amber-600" />
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Vocabulary Matching Card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="bg-amber-500 text-slate-950 text-xs font-bold px-2.5 py-1 rounded-full uppercase">
            Phần III - Trang 10
          </span>
          <h2 className="text-xl font-bold text-slate-900">VOCABULARY: Match words with their meanings</h2>
        </div>
        <p className="text-xs text-slate-500 mb-6">Nối từ vựng với định nghĩa tiếng Anh tương ứng.</p>

        <div className="space-y-4">
          {vocabMatchingPairs.map((pair) => {
            const userAns = vocabAnswers[pair.num];
            const isCorrect = vocabSubmitted && userAns === pair.correctDef;
            return (
              <div key={pair.num} className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full bg-amber-500 text-slate-950 font-bold text-xs flex items-center justify-center">
                    {pair.num}
                  </span>
                  <div>
                    <span className="font-bold text-slate-900 text-sm">{pair.word}</span>
                    <button onClick={() => handleSpeak(pair.word)} className="ml-2 text-slate-400 hover:text-amber-600">
                      <Volume2 className="w-3.5 h-3.5 inline" />
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <select
                    value={userAns || ''}
                    disabled={vocabSubmitted}
                    onChange={(e) => setVocabAnswers({ ...vocabAnswers, [pair.num]: e.target.value })}
                    className="bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-800 w-full sm:w-64"
                  >
                    <option value="">-- Chọn định nghĩa (a-e) --</option>
                    <option value="a">a. a person who manages a home</option>
                    <option value="b">b. someone who earns money</option>
                    <option value="c">c. picking up heavy objects</option>
                    <option value="d">d. work around the house</option>
                    <option value="e">e. food and goods from shop</option>
                  </select>

                  {vocabSubmitted && (
                    <span className={`text-xs font-bold px-2 py-1 rounded ${isCorrect ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}`}>
                      {isCorrect ? 'Đúng' : `Đáp án: (${pair.correctDef})`}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={() => {
              setVocabSubmitted(true);
              onCompleteActivity('vocab-matching');
              let correctCount = 0;
              vocabMatchingPairs.forEach((p) => {
                if (vocabAnswers[p.num] === p.correctDef) correctCount++;
              });
              if (correctCount >= 3) {
                playGrandCorrectSound();
                triggerConfettiExplosion();
              } else {
                playGentleEncouragementSound();
              }
            }}
            className="bg-orange-500 hover:bg-orange-600 text-white font-black px-6 py-2.5 rounded-xl text-sm transition-all shadow-md border border-orange-300"
          >
            Kiểm tra Nối Từ
          </button>
        </div>
      </div>

      {/* Grammar Rules Box */}
      <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-sky-600 text-white rounded-3xl p-6 sm:p-8 shadow-xl border-2 border-orange-400">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-orange-500 p-2.5 rounded-2xl text-white font-bold shadow-md border border-orange-300">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-black text-white">{GRAMMAR_EXPLANATION.title}</h3>
            <p className="text-xs text-sky-100">{GRAMMAR_EXPLANATION.descriptionVi}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
          {GRAMMAR_EXPLANATION.usage.map((u, i) => (
            <div key={i} className="bg-blue-800/80 border border-blue-400/50 rounded-2xl p-5 space-y-2.5 shadow-sm">
              <span className="bg-orange-500 text-white text-xs font-black px-3 py-1 rounded-full border border-orange-300 inline-block">
                {u.tense}
              </span>
              <p className="text-xs font-mono text-sky-100 bg-blue-900/90 p-2.5 rounded-xl border border-blue-400/40 font-bold">
                Cấu trúc: {u.formula}
              </p>
              <div className="text-xs text-sky-100">
                <strong>Dấu hiệu nhận biết:</strong> {u.keywords.join(', ')}
              </div>
              <p className="text-xs text-white italic border-l-3 border-orange-400 pl-2.5 bg-blue-900/30 py-1 rounded-r-lg">
                Ví dụ: {u.exampleEn} ({u.exampleVi})
              </p>
            </div>
          ))}
        </div>

        <div className="mt-4 pt-4 border-t border-blue-400/50 text-xs text-sky-100 space-y-1.5">
          {GRAMMAR_EXPLANATION.notes.map((note, idx) => (
            <p key={idx} className="flex items-start gap-2">
              <span className="text-orange-300 font-bold">⚡</span>
              <span>{note}</span>
            </p>
          ))}
        </div>
      </div>

      {/* Grammar Exercise 1 */}
      <div className="bg-white rounded-3xl border-2 border-blue-100 shadow-sm p-6 sm:p-8">
        <h3 className="text-lg font-black text-slate-900 mb-1">
          4. Bài tập Ngữ pháp 1: Chọn dạng đúng của động từ (Trang 10)
        </h3>
        <p className="text-xs text-slate-500 mb-6">Chọn giữa Hiện tại đơn hay Hiện tại tiếp diễn cho từng câu.</p>

        <div className="space-y-4">
          {grammarEx1Questions.map((q) => {
            const userAns = grammarEx1Answers[q.id];
            const isCorrect = grammarEx1Submitted && userAns === q.correct;
            return (
              <div key={q.id} className="p-4 sm:p-5 rounded-2xl border-2 border-sky-100 bg-sky-50/40 space-y-3">
                <p className="text-sm font-bold text-slate-800">{q.text}</p>
                <div className="flex flex-wrap gap-2">
                  {q.options.map((opt, optIdx) => (
                    <button
                      key={optIdx}
                      disabled={grammarEx1Submitted}
                      onClick={() => setGrammarEx1Answers({ ...grammarEx1Answers, [q.id]: opt })}
                      className={`px-4 py-2 rounded-xl text-xs font-bold border-2 transition-all ${
                        userAns === opt
                          ? 'bg-blue-600 text-white border-blue-600 shadow-md font-black'
                          : 'bg-white text-slate-700 border-sky-200 hover:bg-sky-100'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>

                {grammarEx1Submitted && (
                  <div className={`p-3 rounded-xl text-xs font-bold ${isCorrect ? 'bg-emerald-100 text-emerald-900 border border-emerald-300' : 'bg-rose-100 text-rose-900 border border-rose-300'}`}>
                    <strong>{isCorrect ? '✓ Chính xác!' : `✗ Chưa chính xác. Đáp án đúng: ${q.correct}`}</strong> - {q.exp}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={() => {
              setGrammarEx1Submitted(true);
              onCompleteActivity('grammar-ex1');
              let correctCount = 0;
              grammarEx1Questions.forEach((q) => {
                if (grammarEx1Answers[q.id] === q.correct) correctCount++;
              });
              if (correctCount >= 3) {
                playGrandCorrectSound();
                triggerConfettiExplosion();
              } else {
                playGentleEncouragementSound();
              }
            }}
            className="bg-orange-500 hover:bg-orange-600 text-white font-black px-6 py-2.5 rounded-xl text-sm transition-all shadow-md border border-orange-300"
          >
            Kiểm tra bài tập 1
          </button>
        </div>
      </div>
    </div>
  );
};
