const API_MODEL = "gemini-2.5-flash-preview-05-20";
const TTS_MODEL = "gemini-2.5-flash-preview-tts";

const getApiKey = () => {
  return import.meta.env.VITE_GEMINI_API_KEY || "";
};

export const callGemini = async (prompt, systemPrompt = "") => {
  const apiKey = getApiKey();

  if (!apiKey) {
    console.warn("Gemini API key not configured");
    return "Veuillez configurer votre cle API Gemini dans le fichier .env";
  }

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${API_MODEL}:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          systemInstruction: systemPrompt ? { parts: [{ text: systemPrompt }] } : undefined,
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 500,
          },
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error("API Error:", response.status, errorData);
      throw new Error(`API Error: ${response.status}`);
    }

    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || "Desole, je n'ai pas pu obtenir de reponse.";
  } catch (error) {
    console.error("Gemini API error:", error);
    return "Une erreur est survenue lors de la communication avec le coach.";
  }
};

export const generateTTS = async (text) => {
  const apiKey = getApiKey();

  if (!apiKey) {
    throw new Error("API key not configured");
  }

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${TTS_MODEL}:generateContent?key=${apiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: `Dis de maniere chaleureuse : ${text}` }] }],
        generationConfig: {
          responseModalities: ["AUDIO"],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: "Aoede" },
            },
          },
        },
      }),
    }
  );

  if (!response.ok) {
    throw new Error("TTS API Error");
  }

  const result = await response.json();
  return result.candidates[0].content.parts[0].inlineData.data;
};

// System prompts for different use cases
export const SYSTEM_PROMPTS = {
  coach: `Tu es Coach Vitalite, un assistant bienveillant specialise dans l'accompagnement des seniors pour le sport et le bien-etre.
Tu reponds toujours en francais avec empathie et encouragement.
Tu donnes des conseils adaptes aux capacites physiques des personnes agees.
Tes reponses sont concises et faciles a comprendre.`,

  nutritionist: `Tu es un nutritionniste specialise dans l'alimentation des seniors.
Tu proposes des repas equilibres, faciles a preparer et adaptes aux besoins nutritionnels des personnes agees.
Tes suggestions prennent en compte les eventuels problemes de mastication ou de digestion.
Reponds en francais de maniere claire et pratique.`,

  adaptation: `Tu es un coach sportif expert en adaptation d'exercices pour les seniors.
Tu sais modifier les exercices pour qu'ils restent efficaces tout en etant securises.
Tu prends en compte les douleurs, limitations de mobilite et conditions medicales courantes.
Tes conseils sont pratiques, rassurants et bases sur la securite.`,
};
