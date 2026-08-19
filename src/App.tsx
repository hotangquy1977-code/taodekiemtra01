import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { StudentProfileModal } from './components/StudentProfileModal';
import { TestEngine } from './components/TestEngine';
import { TestHistoryView } from './components/TestHistoryView';
import { GettingStartedTab } from './components/GettingStartedTab';
import { LanguageTab } from './components/LanguageTab';
import { ReadingTab } from './components/ReadingTab';
import { SpeakingListeningTab } from './components/SpeakingListeningTab';
import { WritingCultureTab } from './components/WritingCultureTab';
import { LookingBackTab } from './components/LookingBackTab';
import { FlashcardsTab } from './components/FlashcardsTab';
import { TeacherNotesTab } from './components/TeacherNotesTab';
import { StudentProfile } from './types';
import { Sparkles, BookOpen } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('test-engine');
  const [studySubTab, setStudySubTab] = useState('getting-started');
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [studentProfile, setStudentProfile] = useState<StudentProfile | null>(() => {
    try {
      const saved = localStorage.getItem('GIA_SU_TIENG_ANH_10_STUDENT');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [completedActivities, setCompletedActivities] = useState<string[]>([]);

  const handleSaveProfile = (profile: StudentProfile) => {
    setStudentProfile(profile);
    try {
      localStorage.setItem('GIA_SU_TIENG_ANH_10_STUDENT', JSON.stringify(profile));
    } catch (e) {
      console.error(e);
    }
  };

  const handleCompleteActivity = (activityId: string) => {
    if (!completedActivities.includes(activityId)) {
      setCompletedActivities((prev) => [...prev, activityId]);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-blue-50/30 to-sky-100/50 text-slate-900 flex flex-col font-sans">
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        studentProfile={studentProfile}
        onOpenProfileModal={() => setIsProfileModalOpen(true)}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Main Section Navigation */}
        {activeTab === 'test-engine' && (
          <TestEngine
            studentProfile={studentProfile}
            onOpenProfileModal={() => setIsProfileModalOpen(true)}
            onCompleteActivity={handleCompleteActivity}
          />
        )}

        {activeTab === 'report-history' && (
          <TestHistoryView
            studentProfile={studentProfile}
            onStartNewTest={() => setActiveTab('test-engine')}
          />
        )}

        {activeTab === 'study-guide' && (
          <div className="space-y-6">
            {/* Sub Nav for Study Guide */}
            <div className="bg-white p-2 rounded-2xl border-2 border-blue-200 shadow-sm flex overflow-x-auto gap-1.5 scrollbar-none">
              {[
                { id: 'getting-started', label: '1. Getting Started' },
                { id: 'language', label: '2. Language & Pronunciation' },
                { id: 'reading', label: '3. Reading' },
                { id: 'speaking-listening', label: '4. Speaking & Listening' },
                { id: 'writing-culture', label: '5. Writing & Culture' },
                { id: 'looking-back', label: '6. Looking Back' },
              ].map((sub) => {
                const isActive = studySubTab === sub.id;
                return (
                  <button
                    key={sub.id}
                    onClick={() => setStudySubTab(sub.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-black whitespace-nowrap transition-all ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20 border border-blue-400'
                        : 'text-slate-700 hover:text-blue-700 hover:bg-sky-50'
                    }`}
                  >
                    {sub.label}
                  </button>
                );
              })}
            </div>

            {studySubTab === 'getting-started' && (
              <GettingStartedTab onCompleteActivity={handleCompleteActivity} />
            )}
            {studySubTab === 'language' && (
              <LanguageTab onCompleteActivity={handleCompleteActivity} />
            )}
            {studySubTab === 'reading' && (
              <ReadingTab onCompleteActivity={handleCompleteActivity} />
            )}
            {studySubTab === 'speaking-listening' && (
              <SpeakingListeningTab onCompleteActivity={handleCompleteActivity} />
            )}
            {studySubTab === 'writing-culture' && <WritingCultureTab />}
            {studySubTab === 'looking-back' && <LookingBackTab />}
          </div>
        )}

        {activeTab === 'flashcards' && <FlashcardsTab />}

        {activeTab === 'teacher-notes' && <TeacherNotesTab />}
      </main>

      {/* Student Profile Modal */}
      <StudentProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        onSaveProfile={handleSaveProfile}
        currentProfile={studentProfile}
      />

      <footer className="bg-slate-900 text-white border-t border-slate-800 py-6 text-center text-xs">
        <div className="max-w-7xl mx-auto px-4 space-y-2">
          <p className="font-bold text-amber-400">
            GIA SƯ MÔN TIẾNG ANH LỚP 10 — GIÁO VIÊN DƯƠNG ĐOÀN
          </p>
          <p className="text-slate-400">
            Hệ thống ôn luyện & thi thử chuẩn cấu trúc Bộ Giáo dục (Nhận biết - Thông hiểu - Vận dụng).
          </p>
        </div>
      </footer>
    </div>
  );
}
