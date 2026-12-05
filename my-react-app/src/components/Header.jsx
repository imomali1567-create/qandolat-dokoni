import { useState } from 'react';

const LANGUAGES = [
  { code: 'uz', label: 'UZ' },
  { code: 'ru', label: 'RU' },
  { code: 'en', label: 'EN' },
  { code: 'it', label: 'IT' },
];

/**
 * Sticky navigation header with 5-page routing, 4-language selector,
 * dark/light theme toggle, favorites/cart counters, and admin login trigger.
 */
export default function Header({
  activePage,
  onNavigate,
  lang,
  onChangeLang,
  theme,
  onToggleTheme,
  favoritesCount,
  cartCount,
  onOpenCart,
  isAdmin,
  onOpenLogin,
  onLogout,
  t,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { id: 'home', label: t.nav.home },
    { id: 'catalog', label: t.nav.catalog },
    { id: 'favorites', label: t.nav.favorites },
    { id: 'atelier', label: t.nav.atelier },
    { id: 'admin', label: t.nav.admin },
  ];

  const handleNavClick = (pageId) => {
    setMobileOpen(false);
    if (pageId === 'admin' && !isAdmin) {
      onOpenLogin();
      return;
    }
    onNavigate(pageId);
  };

  return (
    <>
      <div className="ibo-announcement" aria-label="Bakery highlights">
        <div className="ibo-announcement-track">
          {[0, 1].map((dup) => (
            <div key={dup} style={{ display: 'flex', gap: '48px' }}>
              <span>
                <i className="ibo-dot" />
                {t.ticker.one}
              </span>
              <span>
                <i className="ibo-dot" />
                {t.ticker.two}
              </span>
              <span>
                <i className="ibo-dot" />
                {t.ticker.three}
              </span>
              <span>
                <i className="ibo-dot" />
                {t.ticker.four}
              </span>
            </div>
          ))}
        </div>
      </div>

      <header className="ibo-header">
        <div className="ibo-container ibo-header-inner">
          <button
            type="button"
            className="ibo-brand"
            onClick={() => handleNavClick('home')}
            aria-label="IboQand Home"
          >
            <span className="ibo-brand-mark">IQ</span>
            <span className="ibo-brand-text">
              <span className="ibo-brand-name">IboQand</span>
              <span className="ibo-brand-tag">{t.brandTag}</span>
            </span>
          </button>

          <nav className="ibo-nav" aria-label="Primary navigation">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`ibo-nav-btn ${activePage === item.id ? 'is-active' : ''}`}
                onClick={() => handleNavClick(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="ibo-header-actions">
            <div className="ibo-lang-group" role="group" aria-label="Language switcher">
              {LANGUAGES.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  className={`ibo-lang-btn ${lang === item.code ? 'is-active' : ''}`}
                  onClick={() => onChangeLang(item.code)}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="ibo-icon-btn"
              onClick={onToggleTheme}
              title={theme === 'light' ? t.theme.toDark : t.theme.toLight}
              aria-label={theme === 'light' ? t.theme.toDark : t.theme.toLight}
            >
              {theme === 'light' ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="5" />
                  <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
                </svg>
              )}
            </button>

            <button
              type="button"
              className="ibo-icon-btn"
              onClick={() => handleNavClick('favorites')}
              title={t.nav.favorites}
              aria-label={t.nav.favorites}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
              {favoritesCount > 0 && <span className="ibo-badge">{favoritesCount}</span>}
            </button>

            <button
              type="button"
              className="ibo-icon-btn"
              onClick={onOpenCart}
              title={t.cart.title}
              aria-label={t.cart.title}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              {cartCount > 0 && <span className="ibo-badge">{cartCount}</span>}
            </button>

            {isAdmin ? (
              <button
                type="button"
                className="ibo-auth-btn is-admin"
                onClick={() => (activePage === 'admin' ? onLogout() : handleNavClick('admin'))}
              >
                <span className="ibo-live-dot" />
                {activePage === 'admin' ? t.auth.logout : t.auth.adminActive}
              </button>
            ) : (
              <button type="button" className="ibo-auth-btn" onClick={onOpenLogin}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                {t.auth.loginBtn}
              </button>
            )}

            <button
              type="button"
              className="ibo-icon-btn ibo-mobile-toggle"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle menu"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                {mobileOpen ? (
                  <path d="M18 6L6 18M6 6l12 12" />
                ) : (
                  <path d="M3 12h18M3 6h18M3 18h18" />
                )}
              </svg>
            </button>
          </div>
        </div>

        <div className={`ibo-mobile-drawer ${mobileOpen ? 'is-open' : ''}`}>
          <div className="ibo-mobile-nav">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`ibo-nav-btn ${activePage === item.id ? 'is-active' : ''}`}
                style={{ textAlign: 'left' }}
                onClick={() => handleNavClick(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="ibo-mobile-meta">
            <div className="ibo-lang-group" style={{ display: 'inline-flex' }}>
              {LANGUAGES.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  className={`ibo-lang-btn ${lang === item.code ? 'is-active' : ''}`}
                  onClick={() => onChangeLang(item.code)}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
              {t.brandTag}
            </span>
          </div>
        </div>
      </header>
    </>
  );
}
