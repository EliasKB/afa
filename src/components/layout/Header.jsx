import { useState } from 'react';
import { SectionMenu } from '../navigation/SectionMenu';

const languageOptions = [
  { code: 'sv', label: 'Svenska' },
  { code: 'en', label: 'English' },
  { code: 'fa', label: 'پارسی' },
];

export function Header({
  brandLogo,
  content,
  currentLanguage,
  darkBrandLogo,
  menuItems,
  menuOpen,
  onNavigate,
  onSetLanguage,
  onSetTheme,
  onToggleMenu,
  theme,
}) {
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const logoSrc = theme === 'dark' ? darkBrandLogo : brandLogo;

  const handleLanguageSelect = (langCode) => {
    onSetLanguage(langCode);
    setLangMenuOpen(false);
  };

  const handleThemeSelect = (themeCode) => {
    onSetTheme(themeCode);
    setThemeMenuOpen(false);
  };

  return (
    <header className="site-header">
      <div className="header-shell">
        <div className="header-bar">
          <button className="brand-mark" type="button" onClick={() => onNavigate('hero')}>
            <img src={logoSrc} alt="AFA logo" />
            <span className="brand-wordmark">{content.brandName}</span>
          </button>

          <div className="utility-links" aria-label="Quick links">
            {content.utilityLinks.map((link) => (
              <button key={link.target} type="button" onClick={() => onNavigate(link.target)}>
                {link.label}
              </button>
            ))}
          </div>

          <div className="header-actions">
            <button
              className="menu-trigger"
              type="button"
              aria-expanded={menuOpen}
              aria-label={content.menuButtonAria}
              onClick={onToggleMenu}
            >
              <span>{content.menuButtonLabel}</span>
              <span className="menu-trigger-icon" aria-hidden="true">
                {menuOpen ? (
                  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                    <line x1="4" y1="4" x2="16" y2="16" />
                    <line x1="16" y1="4" x2="4" y2="16" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                    <line x1="3" y1="6" x2="17" y2="6" />
                    <line x1="3" y1="10" x2="17" y2="10" />
                    <line x1="3" y1="14" x2="17" y2="14" />
                  </svg>
                )}
              </span>
            </button>

            <div className="language-selector">
              <button
                className="header-action language-toggle"
                type="button"
                aria-label={content.languageToggleAria}
                aria-expanded={langMenuOpen}
                onClick={() => setLangMenuOpen((open) => !open)}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="globe-icon">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M2 12h20" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
              </button>
              {langMenuOpen && (
                <div className="language-dropdown">
                  {languageOptions.map((lang) => (
                    <button
                      key={lang.code}
                      type="button"
                      className={`language-option ${currentLanguage === lang.code ? 'is-active' : ''}`}
                      onClick={() => handleLanguageSelect(lang.code)}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="theme-selector">
              <button
                className="header-action theme-toggle"
                type="button"
                aria-label={content.themeToggleAria}
                aria-expanded={themeMenuOpen}
                onClick={() => setThemeMenuOpen((open) => !open)}
              >
                {theme === 'dark' ? (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="theme-icon">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="theme-icon">
                    <circle cx="12" cy="12" r="5" />
                    <line x1="12" y1="1" x2="12" y2="3" />
                    <line x1="12" y1="21" x2="12" y2="23" />
                    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                    <line x1="1" y1="12" x2="3" y2="12" />
                    <line x1="21" y1="12" x2="23" y2="12" />
                    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                  </svg>
                )}
              </button>
              {themeMenuOpen && (
                <div className="theme-dropdown">
                  <button
                    type="button"
                    className={`theme-option ${theme === 'light' ? 'is-active' : ''}`}
                    onClick={() => handleThemeSelect('light')}
                  >
                    {content.themeOptions.light}
                  </button>
                  <button
                    type="button"
                    className={`theme-option ${theme === 'dark' ? 'is-active' : ''}`}
                    onClick={() => handleThemeSelect('dark')}
                  >
                    {content.themeOptions.dark}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        <SectionMenu
          items={menuItems}
          isOpen={menuOpen}
          onNavigate={onNavigate}
          title={content.menuTitle}
        />
      </div>
    </header>
  );
}
