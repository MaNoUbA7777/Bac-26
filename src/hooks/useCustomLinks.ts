import { useState, useEffect } from "react";

export function useCustomLinks() {
  const [links, setLinks] = useState<Record<string, string>>({});
  const [userEmail, setUserEmail] = useState("anonymous");

  useEffect(() => {
    const email = localStorage.getItem("bac2026_current_user") || "anonymous";
    setUserEmail(email);
    
    const saved = localStorage.getItem(`bac2026_elios_links_${email}`);
    if (saved) {
      try {
        setLinks(JSON.parse(saved));
      } catch (e) {}
    } else {
        // Fallback for older version
        const oldSaved = localStorage.getItem("bac2026_elios_links");
        if (oldSaved && email === "anonymous") {
            try {
                setLinks(JSON.parse(oldSaved));
            } catch (e) {}
        }
    }
  }, []);

  const setLink = (sectionId: string, url: string) => {
    setLinks((prev) => {
      const next = { ...prev };
      if (url) {
        next[sectionId] = url;
      } else {
        delete next[sectionId];
      }
      localStorage.setItem(`bac2026_elios_links_${userEmail}`, JSON.stringify(next));
      return next;
    });
  };

  return { links, setLink };
}
