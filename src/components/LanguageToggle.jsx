import React from 'react';

export default function LanguageToggle({ value, onChange, labels }) {
  return (
    <div className="language-toggle" role="group" aria-label="Selector de idioma">
      {['en', 'es'].map((lang) => {
        const active = value === lang;
        return (
          <button
            key={lang}
            type="button"
            className={`lang-btn ${active ? 'active' : ''}`}
            onClick={() => onChange(lang)}
            aria-pressed={active}
          >
            {labels[lang]}
          </button>
        );
      })}
    </div>
  );
}
