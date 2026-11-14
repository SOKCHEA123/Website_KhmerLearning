import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { khmer } from '../Translate/khmer';
import { english } from '../Translate/English';
import logoImg from '../assets/image/Logo.png';

/* ─── Smooth Glass 3D — CSS ─────────────────────────────────────── */
const css = `
  @keyframes shimmerBar {
    0%   { background-position: 200% center; }
    100% { background-position: -200% center; }
  }

  /* scrolled-shadow added by JS */
  .hdr-root { transition: box-shadow 0.4s ease, background 0.4s ease; }

  /* Logo */
  .hdr-logo {
    transition: transform 0.4s cubic-bezier(0.34,1.56,0.64,1), filter 0.4s ease;
  }
  .hdr-logo:hover {
    transform: translateY(-2px) scale(1.05);
    filter: drop-shadow(0 6px 16px rgba(99,102,241,0.4));
  }

  /* Nav pill */
  .hdr-nav-link {
    position: relative;
    transition: color 0.25s ease, background 0.3s ease, transform 0.3s ease;
  }
  /* soft underline dot */
  .hdr-nav-link::after {
    content: '';
    position: absolute;
    bottom: 3px;
    left: 50%;
    transform: translateX(-50%);
    width: 0;
    height: 3px;
    border-radius: 99px;
    background: linear-gradient(90deg, #818cf8, #c084fc);
    transition: width 0.35s cubic-bezier(0.4,0,0.2,1);
  }
  .hdr-nav-link:hover::after,
  .hdr-nav-link.active::after { width: 50%; }
  .hdr-nav-link:hover { transform: translateY(-1px); }

  /* Buttons */
  .hdr-btn {
    position: relative;
    overflow: hidden;
    transition: transform 0.3s cubic-bezier(0.34,1.56,0.64,1),
                box-shadow 0.3s ease;
  }
  .hdr-btn::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(130deg, rgba(255,255,255,0.14) 0%, transparent 60%);
    pointer-events: none;
    border-radius: inherit;
  }
  .hdr-btn:hover  { transform: translateY(-2px) scale(1.06); }
  .hdr-btn:active { transform: scale(0.96); transition-duration: 0.1s; }
`;

const StyleTag = () => <style dangerouslySetInnerHTML={{ __html: css }} />;

/* ─── Helpers ────────────────────────────────────────────────────── */
const NAV = [
  { to: '/',        labelKH: 'ទំព័រដើម',   labelEN: 'Home',       icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
  { to: '/courses', labelKH: 'វគ្គសិក្សា', labelEN: 'Courses',    icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253' },
  { to: '/about',   labelKH: 'អំពីយើង',    labelEN: 'About',      icon: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
  { to: '/contact', labelKH: 'ទាក់ទងយើង', labelEN: 'Contact Us', icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
];

/* ─── Component ──────────────────────────────────────────────────── */
const Header = ({ language, setLanguage }) => {
  const [isMenuOpen,     setIsMenuOpen]     = useState(false);
  const [darkMode,       setDarkMode]       = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [scrolled,       setScrolled]       = useState(false);
  const dropdownRef = useRef(null);
  const location    = useLocation();
  const t           = language === 'KH' ? khmer : english;

  /* scroll shadow */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* click outside dropdown */
  useEffect(() => {
    const fn = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target))
        setIsDropdownOpen(false);
    };
    document.addEventListener('mousedown', fn);
    return () => document.removeEventListener('mousedown', fn);
  }, []);

  /* dark mode class */
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const playClick = () => {
    try {
      const a = new Audio('https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3');
      a.volume = 0.5;
      a.play().catch(() => {});
    } catch (_) {}
  };

  const toggleLang = () => { playClick(); setLanguage(language === 'KH' ? 'EN' : 'KH'); };

  /* ── Derived colours (dark / light) ── */
  const D = darkMode;

  const hdrBg     = D ? 'rgba(10,14,28,0.88)'  : 'rgba(255,255,255,0.88)';
  const hdrBorder = D ? 'rgba(99,102,241,0.12)' : 'rgba(203,213,225,0.5)';
  const hdrShadow = scrolled
    ? D ? '0 8px 32px rgba(0,0,0,0.6)'
        : '0 8px 32px rgba(99,102,241,0.09), 0 2px 8px rgba(0,0,0,0.05)'
    : '0 1px 0 rgba(0,0,0,0.04)';

  /* pill bg for active nav link — no border, just soft glow */
  const activePill = D
    ? 'rgba(99,102,241,0.18)'
    : 'rgba(99,102,241,0.09)';
  const activeText = D ? '#a5b4fc' : '#4f46e5';
  const idleText   = D ? 'rgba(203,213,225,0.85)' : 'rgba(55,65,81,0.85)';

  /* glass button style */
  const glassBtn = {
    background  : D ? 'rgba(99,102,241,0.14)' : 'rgba(255,255,255,0.65)',
    border      : `1px solid ${D ? 'rgba(129,140,248,0.2)' : 'rgba(203,213,225,0.55)'}`,
    boxShadow   : D
      ? '0 2px 10px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.06)'
      : '0 2px 10px rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,0.8)',
  };

  return (
    <>
      <StyleTag />

      {/* ── Header ── */}
      <header
        className="hdr-root sticky top-0 z-50"
        style={{
          background    : hdrBg,
          backdropFilter: 'blur(22px) saturate(160%)',
          WebkitBackdropFilter: 'blur(22px) saturate(160%)',
          borderBottom  : `1px solid ${hdrBorder}`,
          boxShadow     : hdrShadow,
        }}
      >
        {/* animated gradient top line */}
        <div style={{
          position        : 'absolute',
          top: 0, left: 0, right: 0,
          height          : '2px',
          background      : 'linear-gradient(90deg, transparent, #818cf8, #c084fc, #22d3ee, #818cf8, transparent)',
          backgroundSize  : '200% 100%',
          animation       : 'shimmerBar 4s linear infinite',
          opacity         : D ? 0.7 : 0.55,
        }} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{ position: 'relative' }}>
          <div className="flex items-center justify-between h-[68px]">

            {/* ── Logo ── */}
            <Link to="/" onClick={playClick} className="hdr-logo flex items-center gap-2.5 flex-shrink-0">
              <div className="w-10 h-10 rounded-2xl overflow-hidden flex-shrink-0"
                style={{
                  boxShadow: D
                    ? '0 4px 14px rgba(99,102,241,0.35), inset 0 1px 0 rgba(255,255,255,0.08)'
                    : '0 4px 14px rgba(99,102,241,0.18), inset 0 1px 0 rgba(255,255,255,0.6)',
                  border: `1.5px solid ${D ? 'rgba(129,140,248,0.22)' : 'rgba(99,102,241,0.14)'}`,
                }}
              >
                <img src={logoImg} alt="Logo" className="w-full h-full object-cover" />
              </div>

              <div className="leading-none">
                <div className="text-[1.25rem] font-black tracking-tight leading-none"
                  style={{
                    background       : D
                      ? 'linear-gradient(135deg,#c7d2fe 0%,#a5b4fc 40%,#818cf8 100%)'
                      : 'linear-gradient(135deg,#312e81 0%,#4f46e5 50%,#7c3aed 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor : 'transparent',
                    backgroundClip      : 'text',
                  }}
                >
                  Video<span style={{
                    background       : 'linear-gradient(135deg,#818cf8,#c084fc,#22d3ee)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor : 'transparent',
                    backgroundClip      : 'text',
                  }}>Learning</span>
                </div>
                <p className="text-[10px] mt-0.5 font-medium"
                  style={{ color: D ? 'rgba(148,163,184,0.75)' : 'rgba(100,116,139,0.75)' }}
                >{t.subtitle}</p>
              </div>
            </Link>

            {/* ── Desktop Nav ── */}
            <nav className="hidden xl:flex items-center gap-1">
              {NAV.map(({ to, labelKH, labelEN, icon }) => {
                const active = location.pathname === to;
                return (
                  <Link
                    key={to}
                    to={to}
                    onClick={playClick}
                    className={`hdr-nav-link flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold${active ? ' active' : ''}`}
                    style={{
                      color     : active ? activeText : idleText,
                      background: active ? activePill : 'transparent',
                      /* NO border, NO box-shadow on active — just soft bg + underline dot */
                    }}
                  >
                    <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d={icon} />
                    </svg>
                    <span>{language === 'KH' ? labelKH : labelEN}</span>
                  </Link>
                );
              })}
            </nav>

            {/* ── Right controls ── */}
            <div className="flex items-center gap-2 sm:gap-2.5">

              {/* Dark mode */}
              <button
                onClick={() => { playClick(); setDarkMode(!darkMode); }}
                className="hdr-btn p-2.5 rounded-xl"
                style={{ ...glassBtn, color: D ? '#fbbf24' : '#64748b' }}
                aria-label="Toggle dark mode"
              >
                {D
                  ? <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
                  : <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>
                }
              </button>

              {/* Language */}
              <button
                onClick={toggleLang}
                className="hdr-btn flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold"
                style={{ ...glassBtn, color: D ? '#a5b4fc' : '#4f46e5' }}
              >
                {language === 'KH'
                  ? <><img src="https://flagcdn.com/w40/kh.png" alt="KH" className="w-5 h-3.5 object-cover rounded-sm"/><span className="hidden sm:inline">ភាសាខ្មែរ</span></>
                  : <><img src="https://flagcdn.com/w40/us.png" alt="EN" className="w-5 h-3.5 object-cover rounded-sm"/><span className="hidden sm:inline">English</span></>
                }
              </button>

              {/* Mobile burger */}
              <div className="xl:hidden">
                <button
                  onClick={() => { playClick(); setIsMenuOpen(!isMenuOpen); }}
                  className="hdr-btn p-2.5 rounded-xl"
                  style={{ ...glassBtn, color: D ? '#94a3b8' : '#475569' }}
                  aria-label="Toggle menu"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {isMenuOpen
                      ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/>
                      : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"/>
                    }
                  </svg>
                </button>
              </div>

              {/* User avatar */}
              <div className="hidden sm:block relative" ref={dropdownRef}>
                <button
                  onClick={() => { playClick(); setIsDropdownOpen(!isDropdownOpen); }}
                  className="hdr-btn flex items-center justify-center w-10 h-10 rounded-full"
                  style={{
                    background: 'linear-gradient(135deg,#6366f1,#8b5cf6)',
                    boxShadow : '0 4px 14px rgba(99,102,241,0.38), inset 0 1px 0 rgba(255,255,255,0.22)',
                    border    : '1.5px solid rgba(255,255,255,0.18)',
                    color     : 'white',
                  }}
                  aria-label="User menu"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                  </svg>
                </button>

                {/* Dropdown */}
                {isDropdownOpen && (
                  <div
                    className="absolute right-0 mt-2.5 w-44 rounded-2xl overflow-hidden z-50"
                    style={{
                      background    : D ? 'rgba(13,17,33,0.95)' : 'rgba(255,255,255,0.97)',
                      backdropFilter: 'blur(20px)',
                      WebkitBackdropFilter: 'blur(20px)',
                      border        : `1px solid ${D ? 'rgba(99,102,241,0.2)' : 'rgba(226,232,240,0.7)'}`,
                      boxShadow     : '0 20px 48px rgba(0,0,0,0.18), 0 4px 16px rgba(99,102,241,0.1)',
                    }}
                  >
                    {[
                      { to: '/login',    label: language === 'KH' ? 'ចូលគណនី' : 'Login' },
                      { to: '/register', label: language === 'KH' ? 'ចុះឈ្មោះថ្មី' : 'Register' },
                    ].map(({ to, label }, i, arr) => (
                      <Link
                        key={to}
                        to={to}
                        onClick={() => { playClick(); setIsDropdownOpen(false); }}
                        className="flex items-center px-4 py-3 text-sm font-semibold transition-colors duration-200"
                        style={{
                          color      : D ? 'rgba(226,232,240,0.88)' : 'rgba(51,65,85,0.88)',
                          borderBottom: i < arr.length - 1
                            ? `1px solid ${D ? 'rgba(99,102,241,0.12)' : 'rgba(226,232,240,0.5)'}`
                            : 'none',
                        }}
                        onMouseEnter={e => e.currentTarget.style.color = '#818cf8'}
                        onMouseLeave={e => e.currentTarget.style.color = D ? 'rgba(226,232,240,0.88)' : 'rgba(51,65,85,0.88)'}
                      >
                        {label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* ── Mobile Menu ── */}
        {isMenuOpen && (
          <>
            <div
              className="fixed inset-0 z-40 xl:hidden"
              style={{ top: '68px', background: 'rgba(0,0,0,0.3)', backdropFilter: 'blur(4px)' }}
              onClick={() => setIsMenuOpen(false)}
            />
            <div
              className="absolute left-3 right-3 z-50 xl:hidden rounded-2xl p-4"
              style={{
                top        : '72px',
                background : D ? 'rgba(13,17,33,0.95)' : 'rgba(255,255,255,0.97)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                border     : `1px solid ${D ? 'rgba(99,102,241,0.18)' : 'rgba(226,232,240,0.7)'}`,
                boxShadow  : '0 20px 48px rgba(0,0,0,0.2)',
              }}
            >
              {/* Login / Register row */}
              <div className="grid grid-cols-2 gap-2.5 mb-3 pb-3"
                style={{ borderBottom: `1px solid ${D ? 'rgba(99,102,241,0.14)' : 'rgba(226,232,240,0.6)'}` }}
              >
                <Link to="/login" onClick={() => { playClick(); setIsMenuOpen(false); }}
                  className="hdr-btn flex items-center justify-center py-2.5 rounded-xl text-sm font-bold"
                  style={{ ...glassBtn, color: D ? '#a5b4fc' : '#4f46e5' }}
                >
                  {language === 'KH' ? 'ចូល' : 'Login'}
                </Link>
                <Link to="/register" onClick={() => { playClick(); setIsMenuOpen(false); }}
                  className="flex items-center justify-center py-2.5 rounded-xl text-sm font-bold text-white"
                  style={{ background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', boxShadow: '0 4px 14px rgba(99,102,241,0.3)' }}
                >
                  {language === 'KH' ? 'ចុះឈ្មោះ' : 'Register'}
                </Link>
              </div>

              {/* Nav links */}
              <div className="space-y-0.5">
                {NAV.map(({ to, labelKH, labelEN }) => {
                  const active = location.pathname === to;
                  return (
                    <Link
                      key={to}
                      to={to}
                      onClick={() => { playClick(); setIsMenuOpen(false); if (to === '/') window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                      className="flex items-center px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200"
                      style={{
                        color     : active ? (D ? '#a5b4fc' : '#4f46e5') : (D ? 'rgba(203,213,225,0.85)' : 'rgba(55,65,81,0.85)'),
                        background: active ? (D ? 'rgba(99,102,241,0.18)' : 'rgba(99,102,241,0.08)') : 'transparent',
                      }}
                    >
                      {language === 'KH' ? labelKH : labelEN}
                    </Link>
                  );
                })}
              </div>
            </div>
          </>
        )}
      </header>
    </>
  );
};

export default Header;
