import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "m7_overlay_data";

const INITIAL_STATE = {
  active: false, // Is the overlay loop active?
  queue: [
    "“The only way to do great work is to love what you do.” - Steve Jobs",
    "“You miss 100% of the shots you don't take.” - Wayne Gretzky",
    "“The best time to plant a tree was 20 years ago. The second best time is now.” - Chinese Proverb",
    "“Your time is limited, so don't waste it living someone else's life.” - Steve Jobs",
    "“Strive not to be a success, but rather to be of value.” - Albert Einstein",
  ],
  settings: {
    duration: 8000, // How long each pair of quotes stays on screen (in ms)
    delay: 1000, // How long the screen is empty between pairs (in ms)
  },
  timestamp: Date.now(), // Used to force updates
};

export function useOverlaySync() {
  // Load initial state from local storage or use default
  const [data, setData] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      // Ensure that the loaded data is merged with the initial state
      // to prevent crashes if the stored data has an old structure.
      const parsed = stored ? JSON.parse(stored) : INITIAL_STATE;
      return { ...INITIAL_STATE, ...parsed };
    } catch (e) {
      console.error("Failed to parse overlay data", e);
      return INITIAL_STATE;
    }
  });

  // Listen for storage events (updates from other tabs)
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          const newData = JSON.parse(e.newValue);
          setData(newData);
        } catch (err) {
          console.error("Sync error:", err);
        }
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  // Function to update data (to be used by Admin Panel)
  const updateOverlay = useCallback((newData) => {
    const dataToSave = { ...newData, timestamp: Date.now() };
    setData(dataToSave);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));

    // Dispatch a custom event so the current tab also reacts if needed (though we already called setData)
    // This is useful if there are multiple listeners in the same tab (rare for this case but good practice)
    window.dispatchEvent(new Event("storage"));
  }, []);

  return { data, updateOverlay };
}
