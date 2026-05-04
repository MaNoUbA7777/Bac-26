import { useState, useEffect } from "react";

export function useProgress() {
  const [completedSections, setCompletedSections] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [userEmail, setUserEmail] = useState("anonymous");

  useEffect(() => {
    const email = localStorage.getItem("bac2026_current_user") || "anonymous";
    setUserEmail(email);
    
    const saved = localStorage.getItem(`bac2026eco_progress_${email}`);
    if (saved) {
      try {
        setCompletedSections(JSON.parse(saved));
      } catch (e) {
        setCompletedSections([]);
      }
    } else {
        // Fallback for older version
        const oldSaved = localStorage.getItem("bac2026eco_progress");
        if (oldSaved && email === "anonymous") {
            try {
                setCompletedSections(JSON.parse(oldSaved));
            } catch (e) {
                setCompletedSections([]);
            }
        }
    }
    setLoaded(true);
  }, []);

  const toggleSection = (id: string, completed: boolean) => {
    setCompletedSections((prev) => {
      let next;
      if (completed) {
        next = prev.includes(id) ? prev : [...prev, id];
      } else {
        next = prev.filter((i) => i !== id);
      }
      localStorage.setItem(`bac2026eco_progress_${userEmail}`, JSON.stringify(next));
      return next;
    });
  };

  return { completedSections, toggleSection, loaded };
}
