import { createContext, useContext, useState } from "react";
import { savedPlaces as demoSavedPlaces } from "../data/dashboard.js";

const SessionContext = createContext(null);
const STORAGE_KEY = "tripzy-demo-session";

const demoUser = {
  name: "Traveler",
  email: "guest@tripzy.com",
  role: "traveler",
  isDemo: true,
};

function nameFromEmail(email) {
  const local = String(email || "").split("@")[0];
  const parts = local.split(/[._-]+/).filter(Boolean);
  if (!parts.length) return demoUser.name;
  return parts.map(word => word[0].toUpperCase() + word.slice(1)).join(" ");
}

function readSession() {
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
}

export function SessionProvider({ children }) {
  const [user, setUser] = useState(() => readSession());
  const [saved, setSaved] = useState(demoSavedPlaces);
  const [lastRemoved, setLastRemoved] = useState(null);

  function signIn(email, role = "traveler", name) {
    const next = { email, name: name || nameFromEmail(email), role, isDemo: true };
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setUser(next);
  }

  function signOut() {
    sessionStorage.removeItem(STORAGE_KEY);
    setUser(null);
  }

  function updateUser(patch) {
    const next = { ...(user || demoUser), ...patch, isDemo: true };
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setUser(next);
  }

  function removeSaved(place) {
    setSaved(current => current.filter(item => item.id !== place.id));
    setLastRemoved(place);
  }

  function undoRemove() {
    if (!lastRemoved) return;
    setSaved(current => [lastRemoved, ...current]);
    setLastRemoved(null);
  }

  return (
    <SessionContext.Provider value={{
      user: user || demoUser,
      signIn,
      signOut,
      updateUser,
      saved,
      removeSaved,
      undoRemove,
      lastRemoved,
    }}>
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  return useContext(SessionContext);
}
