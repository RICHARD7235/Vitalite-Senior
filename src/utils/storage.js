const STORAGE_KEY = "vitalite-senior-progress";

export const loadProgress = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    console.error("Error loading progress:", error);
    return [];
  }
};

export const saveProgress = (completedSessions) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(completedSessions));
  } catch (error) {
    console.error("Error saving progress:", error);
  }
};

export const clearProgress = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error("Error clearing progress:", error);
  }
};
