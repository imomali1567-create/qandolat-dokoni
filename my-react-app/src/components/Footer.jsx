import { useState } from 'react';

const CURRENT_YEAR = new Date().getFullYear();

/**
 * Editorial footer with 5-page links, store locations, newsletter form,
 * and quick language/theme overview.
 */
export default function Footer({
  onNavigate,
  isAdmin,
  onOpenLogin,
  onSubscribe,
  t,
}) {
  const [email, setEmail] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!email.trim()) return;
    onSubscribe(email.trim());
    setEmail('');
  };

  const goAdmin = () => {
    if (!isAdmin) {
      onOpenLogin();
      return;
    }
    onNavigate('admin');
  };

  return (
    <footer className="ibo-footer">
      <div className="ibo-container">
        <div className="ibo-footer-grid">
          <div className="ibo-footer-brand">
            <div className="ibo-brand" style={{ cursor: 'default' }}>
              <span className="ibo-brand-mark">IQ</span>
              <span className="ibo-brand-text">
                <span className="ibo-brand-name">IboQand</span>
                <span className="ibo-brand-tag">{t.brandTag}</span>
              </span>
            </div>
            <p
              style={{
                marginTop: '16px',
                color: 'var(--text-secondary)',
                fontSize: '14px',
                maxWidth: '340px',
              }}
            >
              {t.footer.about}
            </p>
            <p style={{ marginTop: '12px', fontSize: '13px', color: 'var(--text-muted)' }}>
              {t.footer.hours}
            </p>
          </div>

          <div className="ibo-footer-col">
            <h4>{t.footer.pagesTitle}</h4>
            <ul className="ibo-footer-links">
              <li>
                <button type="button" onClick={() => onNavigate('home')}>
                  {t.nav.home}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('catalog')}>
                  {t.nav.catalog}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('favorites')}>
                  {t.nav.favorites}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('atelier')}>
                  {t.nav.atelier}
                </button>
              </li>
              <li>
                <button type="button" onClick={goAdmin}>
                  {t.nav.admin}
                </button>
              </li>
            </ul>
          </div>

          <div className="ibo-footer-col">
            <h4>{t.footer.branchesTitle}</h4>
            <ul className="ibo-footer-links">
              <li>
                <span>Toshkent, Amir Temur 48</span>
              </li>
              <li>
                <span>Chilonzor, Bunyodkor 12</span>
              </li>
              <li>
                <span>Yunusobod, Bog'ishamol 9</span>
              </li>
              <li>
                <a href="tel:+998712004500">+998 71 200 45 00</a>
              </li>
              <li>
                <a href="mailto:atelier@iboqand.uz">atelier@iboqand.uz</a>
              </li>
            </ul>
          </div>

          <div className="ibo-footer-col">
            <h4>{t.footer.newsletterTitle}</h4>
            <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-secondary)' }}>
              {t.footer.newsletterDesc}
            </p>
            <form className="ibo-newsletter" onSubmit={handleSubmit}>
              <input
                type="email"
                className="ibo-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@iboqand.uz"
                required
              />
              <button type="submit" className="ibo-btn ibo-btn-primary ibo-btn-sm">
                {t.footer.subscribeBtn}
              </button>
            </form>
          </div>
        </div>

        <div className="ibo-footer-bottom">
          <span>
            © {CURRENT_YEAR} IboQand Patisserie. {t.footer.rights}
          </span>
          <span>React 19 · Vite · GitHub & Vercel Ready</span>
        </div>
      </div>
    </footer>
  );
}
