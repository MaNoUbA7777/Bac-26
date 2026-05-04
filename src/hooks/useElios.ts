import { useState, useEffect } from "react";

export function useElios() {
  const [unlocked, setUnlocked] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [userEmail, setUserEmail] = useState("anonymous");

  useEffect(() => {
    const email = localStorage.getItem("bac2026_current_user") || "anonymous";
    setUserEmail(email);

    const saved = localStorage.getItem(`bac2026eco_elios_${email}`);
    if (saved === "true") {
      setUnlocked(true);
    } else {
        const oldSaved = localStorage.getItem("bac2026eco_elios");
        if (oldSaved === "true" && email === "anonymous") {
            setUnlocked(true);
        }
    }
    setLoaded(true);
  }, []);

  const unlock = (code: string) => {
    if (code.trim().toLowerCase() === "elios2026") {
      setUnlocked(true);
      localStorage.setItem(`bac2026eco_elios_${userEmail}`, "true");
      return true;
    }
    return false;
  };

  const lock = () => {
    setUnlocked(false);
    localStorage.removeItem(`bac2026eco_elios_${userEmail}`);
  };

  return { unlocked, unlock, lock, loaded };
}
