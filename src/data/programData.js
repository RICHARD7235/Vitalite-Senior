export const programData = [
  {
    id: 1,
    title: "Semaine 1 : Reveil en Douceur",
    goal: "Derouiller les articulations sans douleur.",
    sessions: [
      {
        id: "s1-1",
        day: "Seance 1",
        title: "Revitalize Your Body in Just 15 Minutes | Gentle Stretching",
        duration: "15 min",
        type: "Etirements",
        videoSearch: "Revitalize Your Body in Just 15 Minutes Gentle Stretching for Everyone",
      },
      {
        id: "s1-2",
        day: "Seance 2",
        title: "Exercices de prevention des chutes pour les aines",
        duration: "13 min",
        type: "Securite & Equilibre",
        videoSearch: "Exercices de prevention des chutes pour les aines afin de rester en securite et en forme",
      },
      {
        id: "s1-3",
        day: "Seance 3",
        title: "These 12 TaiChi Exercises Transform Senior Wellness",
        duration: "10 min",
        type: "Tai Chi Debutant",
        videoSearch: "These 12 TaiChi Exercises Transform Senior Wellness",
      },
    ],
  },
  {
    id: 2,
    title: "Semaine 2 : Souffle et Equilibre",
    goal: "Gagner en stabilite et mieux respirer.",
    sessions: [
      {
        id: "s2-1",
        day: "Seance 1",
        title: "30 Minute TaiChi Qigong Flow for STRESS Relief",
        duration: "26 min",
        type: "Flux & Mobilite",
        videoSearch: "30 Minute TaiChi Qigong Flow for STRESS Relief and Full Body Mobility",
      },
      {
        id: "s2-2",
        day: "Seance 2",
        title: "Unleash Your Strength with a 10 Minute FULL BODY TAI CHI",
        duration: "12 min",
        type: "Renforcement Doux",
        videoSearch: "Unleash Your Strength with a 10 Minute FULL BODY TAI CHI Workout",
      },
      {
        id: "s2-3",
        day: "Seance 3",
        title: "DAILY Gentle Workout For SENIORS In Just 20 Minutes",
        duration: "22 min",
        type: "Routine Quotidienne",
        videoSearch: "DAILY Gentle Workout For SENIORS In Just 20 Minutes",
      },
    ],
  },
  {
    id: 3,
    title: "Semaine 3 : Coeur et Vitalite",
    goal: "Stimuler le coeur legerement.",
    sessions: [
      {
        id: "s3-1",
        day: "Seance 1",
        title: "30 Minute FULL BODY Tai Chi Workout Blast",
        duration: "28 min",
        type: "Energie Globale",
        videoSearch: "30 Minute FULL BODY Tai Chi Workout Blast for ENERGY and Tension Relief",
      },
      {
        id: "s3-2",
        day: "Seance 2",
        title: "8 Best Taichi Meridian Stretch for Seniors",
        duration: "13 min",
        type: "Articulations",
        videoSearch: "8 Best Taichi Meridian Stretch for Seniors Boost Circulation",
      },
      {
        id: "s3-3",
        day: "Seance 3",
        title: "Improve Your HEART Health with Simple Hand Exercises",
        duration: "15 min",
        type: "Circulation & Coeur",
        videoSearch: "Improve Your HEART Health with Simple Hand Exercises",
      },
    ],
  },
  {
    id: 4,
    title: "Semaine 4 : Force et Confiance",
    goal: "Consolider les acquis.",
    sessions: [
      {
        id: "s4-1",
        day: "Seance 1",
        title: "Gentle FULL BODY Workout in Just 30 Minutes",
        duration: "28 min",
        type: "Entrainement Complet",
        videoSearch: "Gentle FULL BODY Workout in Just 30 Minutes with TAICHI",
      },
      {
        id: "s4-2",
        day: "Seance 2",
        title: "Safe Exercises for SENIORS 60+ to Ease Back pain",
        duration: "18 min",
        type: "Dos & Jambes",
        videoSearch: "Safe Exercises for SENIORS 60+ to Ease Back pain and Strength Leg",
      },
      {
        id: "s4-3",
        day: "Seance 3",
        title: "GET FIT FAST with Gentle 30 Minute Tai Chi",
        duration: "24 min",
        type: "Challenge Final",
        videoSearch: "GET FIT FAST with this Gentle 30 Minute FULL BODY Tai Chi Workout",
      },
    ],
  },
];

export const getTotalSessions = () => {
  return programData.reduce((total, week) => total + week.sessions.length, 0);
};
