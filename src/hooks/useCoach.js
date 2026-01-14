import { useState, useCallback, useRef } from "react";
import { callGemini, generateTTS, SYSTEM_PROMPTS } from "../services/geminiService";
import { pcmToWav, playAudioBlob } from "../utils/audio";

export const useCoach = () => {
  const [dailyTip, setDailyTip] = useState(null);
  const [isTipLoading, setIsTipLoading] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [isAnalysing, setIsAnalysing] = useState(false);
  const [recipe, setRecipe] = useState(null);
  const [isRecipeLoading, setIsRecipeLoading] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const audioRef = useRef(null);

  const generateDailyTip = useCallback(async () => {
    setIsTipLoading(true);
    try {
      const tip = await callGemini(
        "Donne-moi un conseil sante pratique pour les seniors en une phrase courte et motivante.",
        SYSTEM_PROMPTS.coach
      );
      setDailyTip(tip);
    } catch (error) {
      console.error("Error generating tip:", error);
    } finally {
      setIsTipLoading(false);
    }
  }, []);

  const analyzeProgress = useCallback(async (completedCount, totalCount) => {
    setIsAnalysing(true);
    try {
      const prompt = `L'utilisateur a complete ${completedCount} seances sur ${totalCount} dans son programme de remise en forme pour seniors.
      Donne un bilan court (2-3 phrases) encourageant et personnalise selon sa progression.
      Si peu de seances: encourage a continuer.
      Si beaucoup: felicite et motive pour la suite.`;
      const result = await callGemini(prompt, SYSTEM_PROMPTS.coach);
      setAnalysis(result);
    } catch (error) {
      console.error("Error analyzing progress:", error);
    } finally {
      setIsAnalysing(false);
    }
  }, []);

  const generateRecipe = useCallback(async () => {
    setIsRecipeLoading(true);
    try {
      const prompt = `Propose une idee de repas sain et equilibre pour un senior.
      Inclus: nom du plat, ingredients principaux (5 max), et un conseil nutritionnel.
      Format court et pratique.`;
      const result = await callGemini(prompt, SYSTEM_PROMPTS.nutritionist);
      setRecipe(result);
    } catch (error) {
      console.error("Error generating recipe:", error);
    } finally {
      setIsRecipeLoading(false);
    }
  }, []);

  const speakText = useCallback(async (text) => {
    if (isSpeaking) {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      setIsSpeaking(false);
      return;
    }

    try {
      setIsSpeaking(true);
      const pcmData = await generateTTS(text);
      const wavBlob = pcmToWav(pcmData, 24000);
      const audio = playAudioBlob(wavBlob);
      audioRef.current = audio;
      audio.onended = () => {
        setIsSpeaking(false);
        audioRef.current = null;
      };
      audio.play();
    } catch (error) {
      console.error("Error speaking text:", error);
      setIsSpeaking(false);
    }
  }, [isSpeaking]);

  const stopSpeaking = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    setIsSpeaking(false);
  }, []);

  return {
    dailyTip,
    isTipLoading,
    generateDailyTip,
    analysis,
    isAnalysing,
    analyzeProgress,
    recipe,
    isRecipeLoading,
    generateRecipe,
    isSpeaking,
    speakText,
    stopSpeaking,
  };
};
