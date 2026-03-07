import React from 'react';
import { Facebook } from 'lucide-react';

const FacebookButton = () => {
  return (
    <a
      href="https://www.facebook.com/profile.php?id=100090916177941"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#1877F2] text-white p-4 rounded-full shadow-lg hover:bg-[#0C63D4] transition-all duration-300 hover:scale-110 flex items-center gap-2 vintage-button border-none"
      aria-label="Vizitează-ne pe Facebook"
    >
      <Facebook className="h-6 w-6" />
      <span className="hidden md:inline">Urmărește-ne</span>
    </a>
  );
};

export default FacebookButton;