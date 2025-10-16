import React from 'react';
import { useLanguage } from './LanguageContext';
import { motion } from 'framer-motion';
import { Globe } from 'lucide-react';

const languages = [
  { code: 'sk', label: 'SK', name: 'Slovenčina' },
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'cs', label: 'CZ', name: 'Čeština' },
  { code: 'de', label: 'DE', name: 'Deutsch' }
];

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="relative">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-slate-800/50 backdrop-blur-sm rounded-lg border border-cyan-500/30 shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 hover:border-cyan-400/50 transition-all"
      >
        <Globe className="w-4 h-4 text-cyan-400" />
        <span className="font-medium text-cyan-300">
          {languages.find(l => l.code === language)?.label || 'SK'}
        </span>
      </motion.button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />

          {/* Dropdown */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute right-0 mt-2 w-48 bg-slate-900/95 backdrop-blur-xl rounded-lg shadow-2xl border border-cyan-500/30 overflow-hidden z-50"
          >
            {languages.map((lang) => (
              <motion.button
                key={lang.code}
                onClick={() => {
                  setLanguage(lang.code);
                  setIsOpen(false);
                }}
                whileHover={{ x: 5 }}
                className={`w-full px-4 py-3 text-left hover:bg-cyan-500/20 transition-colors flex items-center justify-between ${
                  language === lang.code ? 'bg-cyan-500/30 text-cyan-300 font-medium border-l-2 border-cyan-400' : 'text-blue-200'
                }`}
              >
                <span>{lang.name}</span>
                <span className="text-sm opacity-60">{lang.label}</span>
              </motion.button>
            ))}
          </motion.div>
        </>
      )}
    </div>
  );
}
