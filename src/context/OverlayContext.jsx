import { createContext, useContext } from "react";
import { useOverlaySync } from "../hooks/useOverlaySync";

const OverlayContext = createContext(null);

export function OverlayProvider({ children }) {
  const { data, updateOverlay } = useOverlaySync();

  return (
    <OverlayContext.Provider value={{ data, updateOverlay }}>
      {children}
    </OverlayContext.Provider>
  );
}

export function useOverlay() {
  const context = useContext(OverlayContext);
  if (!context) {
    throw new Error("useOverlay must be used within an OverlayProvider");
  }
  return context;
}
