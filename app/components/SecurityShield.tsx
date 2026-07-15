'use client';

import { useEffect } from 'react';

export default function SecurityShield() {
  useEffect(() => {
    // 1. Μπλοκάρισμα Δεξί Κλικ (Context Menu)
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };

    // 2. Μπλοκάρισμα Συντομεύσεων Πληκτρολογίου
    const handleKeyDown = (e: KeyboardEvent) => {
      // F12 (DevTools)
      if (e.key === "F12") {
        e.preventDefault();
      }
      // Ctrl + Shift + I (Inspect)
      if (e.ctrlKey && e.shiftKey && e.key === "I") {
        e.preventDefault();
      }
      // Ctrl + Shift + J (Console)
      if (e.ctrlKey && e.shiftKey && e.key === "J") {
        e.preventDefault();
      }
      // Ctrl + U (View Source)
      if (e.ctrlKey && e.key === "u") {
        e.preventDefault();
      }
    };

    // Ενεργοποίηση των "φυλάκων"
    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("keydown", handleKeyDown);

    // Καθαρισμός
    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return null; // Αυτό το component δεν δείχνει τίποτα στην οθόνη, απλά τρέχει το logic πίσω από τις σκηνές
}