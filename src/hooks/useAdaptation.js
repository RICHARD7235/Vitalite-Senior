import { useState, useCallback } from "react";
import { callGemini, SYSTEM_PROMPTS } from "../services/geminiService";

export const useAdaptation = () => {
  const [adaptations, setAdaptations] = useState({});
  const [loadingStates, setLoadingStates] = useState({});
  const [activeInput, setActiveInput] = useState(null);

  const requestAdaptation = useCallback(async (session, constraint) => {
    if (!constraint.trim()) return;

    setLoadingStates((prev) => ({ ...prev, [session.id]: true }));
    setActiveInput(null);

    try {
      const prompt = `L'utilisateur souhaite faire l'exercice "${session.title}" (${session.type}, ${session.duration}) mais il a cette contrainte : "${constraint}".

En tant que coach expert pour seniors, donne exactement 2 conseils d'adaptation:
1. Une modification de l'exercice pour respecter la contrainte
2. Un conseil de securite specifique

Reponds de maniere concise et bienveillante.`;

      const response = await callGemini(prompt, SYSTEM_PROMPTS.adaptation);
      setAdaptations((prev) => ({ ...prev, [session.id]: response }));
    } catch (error) {
      console.error("Error getting adaptation:", error);
      setAdaptations((prev) => ({
        ...prev,
        [session.id]: "Desole, impossible d'obtenir des conseils d'adaptation pour le moment.",
      }));
    } finally {
      setLoadingStates((prev) => ({ ...prev, [session.id]: false }));
    }
  }, []);

  const clearAdaptation = useCallback((sessionId) => {
    setAdaptations((prev) => {
      const newAdaptations = { ...prev };
      delete newAdaptations[sessionId];
      return newAdaptations;
    });
  }, []);

  const openInput = useCallback((sessionId) => {
    setActiveInput(sessionId);
  }, []);

  const closeInput = useCallback(() => {
    setActiveInput(null);
  }, []);

  const isLoading = useCallback(
    (sessionId) => {
      return loadingStates[sessionId] || false;
    },
    [loadingStates]
  );

  const getAdaptation = useCallback(
    (sessionId) => {
      return adaptations[sessionId] || null;
    },
    [adaptations]
  );

  return {
    adaptations,
    activeInput,
    requestAdaptation,
    clearAdaptation,
    openInput,
    closeInput,
    isLoading,
    getAdaptation,
  };
};
