import { useState, useEffect, useCallback } from "react";
import { loadProgress, saveProgress } from "../utils/storage";
import { getTotalSessions } from "../data/programData";

export const useProgress = () => {
  const [completedSessions, setCompletedSessions] = useState([]);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    const saved = loadProgress();
    setCompletedSessions(saved);
  }, []);

  useEffect(() => {
    saveProgress(completedSessions);
  }, [completedSessions]);

  const toggleSession = useCallback((sessionId) => {
    setCompletedSessions((prev) => {
      if (prev.includes(sessionId)) {
        return prev.filter((id) => id !== sessionId);
      } else {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 3000);
        return [...prev, sessionId];
      }
    });
  }, []);

  const isCompleted = useCallback(
    (sessionId) => {
      return completedSessions.includes(sessionId);
    },
    [completedSessions]
  );

  const progressPercentage = Math.round((completedSessions.length / getTotalSessions()) * 100);

  const resetProgress = useCallback(() => {
    setCompletedSessions([]);
  }, []);

  return {
    completedSessions,
    toggleSession,
    isCompleted,
    progressPercentage,
    showConfetti,
    resetProgress,
    completedCount: completedSessions.length,
    totalCount: getTotalSessions(),
  };
};
