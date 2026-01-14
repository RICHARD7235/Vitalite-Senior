import { useState, useCallback } from "react";
import { programData } from "./data/programData";
import { useProgress } from "./hooks/useProgress";
import { useChat } from "./hooks/useChat";
import { useCoach } from "./hooks/useCoach";
import { useAdaptation } from "./hooks/useAdaptation";
import { Header } from "./components/layout/Header";
import { WeekSelector, SessionCard, AnalysisCard, DailyTipCard, ChatWidget } from "./components/features";
import { Confetti, CelebrationBanner } from "./components/ui";

function App() {
  const [activeWeek, setActiveWeek] = useState(0);

  // Custom hooks
  const {
    toggleSession,
    isCompleted,
    progressPercentage,
    showConfetti,
    completedCount,
    totalCount,
  } = useProgress();

  const {
    messages,
    isLoading: isChatLoading,
    isOpen: isChatOpen,
    sendMessage,
    toggleChat,
    messagesEndRef,
  } = useChat();

  const {
    dailyTip,
    isTipLoading,
    generateDailyTip,
    analysis,
    isAnalysing,
    analyzeProgress,
    isSpeaking,
    speakText,
  } = useCoach();

  const {
    activeInput,
    requestAdaptation,
    clearAdaptation,
    openInput,
    closeInput,
    isLoading: isAdaptationLoading,
    getAdaptation,
  } = useAdaptation();

  // Handlers
  const handleAnalyze = useCallback(() => {
    analyzeProgress(completedCount, totalCount);
  }, [analyzeProgress, completedCount, totalCount]);

  const openVideo = useCallback((searchTerm) => {
    window.open(
      `https://www.youtube.com/results?search_query=${encodeURIComponent(searchTerm)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }, []);

  const currentWeek = programData[activeWeek];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-24 md:pb-10">
      <Header progressPercentage={progressPercentage} />

      <main className="max-w-2xl mx-auto p-4 md:p-6 space-y-6">
        {/* Coach Analysis Section */}
        <AnalysisCard
          analysis={analysis}
          isAnalysing={isAnalysing}
          onAnalyze={handleAnalyze}
          isSpeaking={isSpeaking}
          onSpeak={speakText}
          completedCount={completedCount}
        />

        {/* Daily Tip Section */}
        <DailyTipCard
          tip={dailyTip}
          isLoading={isTipLoading}
          onGenerate={generateDailyTip}
        />

        {/* Week Selector */}
        <WeekSelector
          weeks={programData}
          activeWeek={activeWeek}
          onSelectWeek={setActiveWeek}
        />

        {/* Sessions List */}
        <div className="space-y-6">
          <div className="px-2">
            <h2 className="text-xl font-bold text-slate-800">{currentWeek.title}</h2>
            <p className="text-slate-500 text-sm mt-1">{currentWeek.goal}</p>
          </div>

          {currentWeek.sessions.map((session) => (
            <SessionCard
              key={session.id}
              session={session}
              isCompleted={isCompleted(session.id)}
              onToggleComplete={toggleSession}
              onOpenVideo={openVideo}
              adaptation={getAdaptation(session.id)}
              isLoadingAdaptation={isAdaptationLoading(session.id)}
              showAdaptationInput={activeInput === session.id}
              onOpenAdaptationInput={() => openInput(session.id)}
              onCloseAdaptationInput={closeInput}
              onRequestAdaptation={requestAdaptation}
              onClearAdaptation={() => clearAdaptation(session.id)}
            />
          ))}
        </div>
      </main>

      {/* Chat Widget */}
      <ChatWidget
        isOpen={isChatOpen}
        onToggle={toggleChat}
        messages={messages}
        onSendMessage={sendMessage}
        isLoading={isChatLoading}
        messagesEndRef={messagesEndRef}
      />

      {/* Celebration Effects */}
      <Confetti show={showConfetti} />
      <CelebrationBanner show={showConfetti} message="BRAVO !" />
    </div>
  );
}

export default App;
