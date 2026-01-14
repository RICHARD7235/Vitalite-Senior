import { useState, useCallback, useRef, useEffect } from "react";
import { callGemini, SYSTEM_PROMPTS } from "../services/geminiService";

const INITIAL_MESSAGE = {
  role: "assistant",
  text: "Bonjour ! Je suis votre Coach Vitalite. Comment puis-je vous aider aujourd'hui ?",
};

export const useChat = () => {
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  const sendMessage = useCallback(async (userMessage) => {
    if (!userMessage.trim()) return;

    const userMsg = { role: "user", text: userMessage };
    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const response = await callGemini(userMessage, SYSTEM_PROMPTS.coach);
      const assistantMsg = { role: "assistant", text: response };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (error) {
      const errorMsg = {
        role: "assistant",
        text: "Desole, une erreur s'est produite. Veuillez reessayer.",
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const toggleChat = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  const clearChat = useCallback(() => {
    setMessages([INITIAL_MESSAGE]);
  }, []);

  return {
    messages,
    isLoading,
    isOpen,
    sendMessage,
    toggleChat,
    clearChat,
    messagesEndRef,
  };
};
