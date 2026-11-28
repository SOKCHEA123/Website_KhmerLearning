import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { khmer } from '../Translate/khmer';
import { english } from '../Translate/English';
import logoImg from '../assets/image/Logo.png';

/* ─── Professional Simple — CSS ─────────────────────────────────── */
const css = `
  .hdr-root { transition: box-shadow 0.3s ease, background 0.3s ease; }
  .hdr-logo { transition: opacity 0.2s ease; }
  .hdr-logo:hover { opacity: 0.85; }

  .hdr-nav-link {
    position: relative;
    transition: color 0.2s ease, background 0.2s ease;
  }
  .hdr-nav-link::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 0;
    height: 2px;
    border-radius: 2px;
    background: currentColor;
    transition: width 0.25s ease;
  }
  .hdr-nav-link:hover::after,
  .hdr-nav-link.active::after { width: 20px; }

  .hdr-btn { transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease; }
  .hdr-btn:active { transform: scale(0.97); }

  @keyframes festSnowFall {
    0% { transform: translateY(-16px) translateX(0px); opacity: 0; }
    20% { opacity: 0.85; }
    80% { opacity: 0.85; }
    100% { transform: translateY(76px) translateX(10px); opacity: 0; }
  }
  @keyframes festPetalFloat {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    50% { transform: translateY(-4px) rotate(8deg); }
  }
  .fest-snow { animation: festSnowFall 4.5s linear infinite; }
  .fest-petal { animation: festPetalFloat 3.6s ease-in-out infinite; }
`;

const StyleTag = () => <style dangerouslySetInnerHTML={{ __html: css }} />;

export const FESTIVAL_OPTIONS = [
  {
    id: 'normal',
    emoji: '✨',
    labelKH: 'ធម្មតា',
    labelEN: 'Normal',
  },
  {
    id: 'water-festival',
    emoji: '🚣‍♂️',
    labelKH: 'បុណ្យអុំទូក',
    labelEN: 'Water Festival',
  },
  {
    id: 'khmer-new-year',
    emoji: '🌸',
    labelKH: 'បុណ្យចូលឆ្នាំខ្មែរ',
    labelEN: 'Khmer New Year',
  },
  {
    id: 'year-end',
    emoji: '❄️',
    labelKH: 'ចុងឆ្នាំ / បុណ្យណូអែល',
    labelEN: 'Year-End / Festive',
  },
  {
    id: 'pchum-ben',
    emoji: '🪷',
    labelKH: 'បុណ្យភ្ជុំបិណ្ឌ',
    labelEN: 'Pchum Ben',
  },
];

/* ─── Helpers & Colored Icons ───────────────────────────────────── */
const NAV = [
  {
    to: '/',
    labelKH: 'ទំព័រដើម',
    labelEN: 'Home',
    iconColor: 'text-sky-500 dark:text-sky-400',
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />,
  },
  {
    to: '/courses',
    labelKH: 'វគ្គសិក្សា',
    labelEN: 'Courses',
    iconColor: 'text-emerald-500 dark:text-emerald-400',
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />,
  },
  {
    to: '/about',
    labelKH: 'អំពីយើង',
    labelEN: 'About',
    iconColor: 'text-violet-500 dark:text-violet-400',
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />,
  },
  {
    to: '/contact',
    labelKH: 'ទាក់ទងយើង',
    labelEN: 'Contact Us',
    iconColor: 'text-rose-500 dark:text-rose-400',
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />,
  },
];

/* ─── Component ──────────────────────────────────────────────────── */
const Header = ({ language, setLanguage, festivalTheme, setFestivalTheme }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isFestivalOpen, setIsFestivalOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const [internalFestival, setInternalFestival] = useState(() => {
    return localStorage.getItem('site_festival_theme') || 'normal';
  });

  const activeFestival = festivalTheme || internalFestival;

  const handleSelectFestival = (id) => {
    setInternalFestival(id);
    localStorage.setItem('site_festival_theme', id);
    if (typeof setFestivalTheme === 'function') {
      setFestivalTheme(id);
    }
    window.dispatchEvent(new CustomEvent('festival-theme-change', { detail: id }));
    setIsFestivalOpen(false);
  };

  const dropdownRef = useRef(null);
  const festivalRef = useRef(null);
  const location = useLocation();
  const t = language === 'KH' ? khmer : english;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const fn = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsDropdownOpen(false);
      }
      if (festivalRef.current && !festivalRef.current.contains(e.target)) {
        setIsFestivalOpen(false);
      }
    };
    document.addEventListener('mousedown', fn);
    return () => document.removeEventListener('mousedown', fn);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const toggleLang = () => setLanguage(language === 'KH' ? 'EN' : 'KH');

  const currentFestivalObj =
    FESTIVAL_OPTIONS.find((item) => item.id === activeFestival) || FESTIVAL_OPTIONS[0];

  /* ── Colors ── */
  const D = darkMode;

  const hdrBg = D
    ? activeFestival === 'normal'
      ? 'rgba(10,14,28,0.92)'
      : 'rgba(18,14,24,0.93)'
    : activeFestival === 'normal'
    ? 'rgba(255,255,255,0.92)'
    : 'rgba(255,252,245,0.93)';

  const hdrBorder =
    activeFestival !== 'normal'
      ? 'rgba(245,158,11,0.28)'
      : D
      ? 'rgba(255,255,255,0.08)'
      : 'rgba(226,232,240,0.8)';

  const hdrShadow = scrolled
    ? D
      ? '0 4px 24px rgba(0,0,0,0.5)'
      : '0 4px 24px rgba(220,38,38,0.08)'
    : 'none';

  const activeText = D ? 'text-primary-400' : 'text-primary';
  const idleText = D ? 'text-slate-300' : 'text-slate-600';
  const activeBg = D ? 'bg-primary/20' : 'bg-primary/10';
  const hoverBg = D ? 'hover:bg-primary/20' : 'hover:bg-primary/10';

  const iconBtn = {
    background: D ? 'rgba(255,255,255,0.04)' : 'rgba(241,245,249,0.8)',
    border: `1px solid ${D ? 'rgba(255,255,255,0.08)' : 'rgba(226,232,240,0.9)'}`,
  };

  return (
    <>
      <StyleTag />

      <header
        className="hdr-root sticky top-0 z-50 overflow-visible"
        style={{
          background: hdrBg,
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderBottom: `1px solid ${hdrBorder}`,
          boxShadow: hdrShadow,
        }}
      >
        {/* ── Subtle Festival Accent Strip inside Header ── */}
        {activeFestival === 'water-festival' && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-amber-500 via-sky-400 to-rose-500 opacity-70" />
        )}
        {activeFestival === 'khmer-new-year' && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 opacity-80" />
        )}
        {activeFestival === 'year-end' && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-sky-400 via-rose-400 to-emerald-400 opacity-75" />
        )}
        {activeFestival === 'pchum-ben' && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-amber-500 via-orange-400 to-amber-600 opacity-75" />
        )}

        {/* ── Subtle Snowflakes for Year-End ── */}
        {activeFestival === 'year-end' && (
          <div className="pointer-events-none absolute inset-0 overflow-hidden select-none">
            <span className="fest-snow absolute top-0 left-[18%] text-[10px] text-sky-400/70">❄</span>
            <span className="fest-snow absolute top-0 left-[52%] text-[10px] text-sky-300/70" style={{ animationDelay: '1.5s' }}>❄</span>
            <span className="fest-snow absolute top-0 right-[22%] text-[10px] text-sky-400/70" style={{ animationDelay: '3s' }}>❄</span>
          </div>
        )}

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">

            {/* ── Logo ── */}
            <Link to="/" className="hdr-logo flex items-center gap-2.5 flex-shrink-0">
              <div className="w-9 h-9 rounded-xl overflow-hidden flex-shrink-0 shadow-sm">
                <img src={logoImg} alt="Logo" className="w-full h-full object-cover" />
              </div>
              <div className="leading-none">
                <div className={`text-lg font-bold tracking-tight ${D ? 'text-white' : 'text-slate-800'}`}>
                  Video<span className="text-primary">Learning</span>
                </div>
                <p className={`text-[10px] mt-0.5 font-medium ${D ? 'text-slate-400' : 'text-slate-500'}`}>
                  {t.subtitle}
                </p>
              </div>
            </Link>

            {/* ── Desktop Nav ── */}
            <nav className="hidden xl:flex items-center gap-1">
              {NAV.map(({ to, labelKH, labelEN, icon, iconColor }) => {
                const active = location.pathname === to;
                return (
                  <Link
                    key={to}
                    to={to}
                    className={`hdr-nav-link flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      active ? `active ${activeText} ${activeBg}` : `${idleText} ${hoverBg}`
                    }`}
                  >
                    <svg className={`w-4 h-4 flex-shrink-0 ${iconColor}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      {icon}
                    </svg>
                    <span>{language === 'KH' ? labelKH : labelEN}</span>
                  </Link>
                );
              })}
            </nav>

            {/* ── Right controls ── */}
            <div className="flex items-center gap-2">

              {/* Festival Option Dropdown */}
              <div className="relative" ref={festivalRef}>
                <button
                  type="button"
                  onClick={() => setIsFestivalOpen(!isFestivalOpen)}
                  className={`hdr-btn flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    activeFestival !== 'normal'
                      ? 'text-amber-700 dark:text-amber-300 bg-amber-500/15 border border-amber-500/35'
                      : `${idleText}`
                  }`}
                  style={activeFestival === 'normal' ? iconBtn : undefined}
                  aria-label="Select festival theme"
                  title={language === 'KH' ? 'ជ្រើសរើសពិធីបុណ្យ' : 'Festival Theme'}
                >
                  <span className={activeFestival !== 'normal' ? 'fest-petal inline-block' : ''}>
                    {currentFestivalObj.emoji}
                  </span>
                  <span className="hidden md:inline max-w-[110px] truncate">
                    {language === 'KH' ? currentFestivalObj.labelKH : currentFestivalObj.labelEN}
                  </span>
                  <svg className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {isFestivalOpen && (
                  <div
                    className="absolute right-0 mt-2 w-56 rounded-xl overflow-hidden z-50 border border-amber-500/25 py-1"
                    style={{
                      background: D ? 'rgba(15,23,42,0.98)' : 'rgba(255,255,255,0.98)',
                      backdropFilter: 'blur(16px)',
                      boxShadow: D
                        ? '0 12px 32px rgba(0,0,0,0.45)'
                        : '0 12px 32px rgba(217,119,6,0.14)',
                    }}
                  >
                    {FESTIVAL_OPTIONS.map((opt) => {
                      const isSelected = activeFestival === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleSelectFestival(opt.id)}
                          className={`w-full flex items-center justify-between px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                            isSelected
                              ? D
                                ? 'bg-amber-500/20 text-amber-300 font-semibold'
                                : 'bg-amber-50 text-amber-800 font-semibold'
                              : D
                              ? 'text-slate-200 hover:bg-white/5'
                              : 'text-slate-700 hover:bg-amber-50/60'
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <span>{opt.emoji}</span>
                            <span>{language === 'KH' ? opt.labelKH : opt.labelEN}</span>
                          </span>
                          {isSelected && (
                            <span className="w-2 h-2 rounded-full bg-amber-500" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Dark mode */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="hdr-btn p-2 rounded-lg"
                style={{ ...iconBtn, color: D ? '#fbbf24' : '#f59e0b' }}
                aria-label="Toggle dark mode"
              >
                {D
                  ? <svg className="w-[18px] h-[18px] text-amber-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
                  : <svg className="w-[18px] h-[18px] text-indigo-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>
                }
              </button>

              {/* Language */}
              <button
                onClick={toggleLang}
                className="hdr-btn flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-semibold text-sky-600 dark:text-sky-400"
                style={iconBtn}
              >
                {language === 'KH'
                  ? <><img src="https://flagcdn.com/w40/kh.png" alt="KH" className="w-4 h-3 object-cover rounded-sm"/><span className="hidden sm:inline">KH</span></>
                  : <><img src="https://flagcdn.com/w40/us.png" alt="EN" className="w-4 h-3 object-cover rounded-sm"/><span className="hidden sm:inline">EN</span></>
                }
              </button>

              {/* Mobile burger */}
              <div className="xl:hidden">
                <button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="hdr-btn p-2 rounded-lg"
                  style={iconBtn}
                  aria-label="Toggle menu"
                >
                  <svg className="w-5 h-5 text-cyan-600 dark:text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="hdr-btn flex items-center justify-center w-9 h-9 rounded-lg bg-indigo-500/10 dark:bg-indigo-400/15 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20"
                  aria-label="User menu"
                >
                  <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                  </svg>
                </button>

                {/* Dropdown */}
                {isDropdownOpen && (
                  <div
                    className="absolute right-0 mt-2 w-44 rounded-xl overflow-hidden z-50 border border-primary/20"
                    style={{
                      background: D ? 'rgba(15,23,42,0.98)' : 'rgba(255,255,255,0.98)',
                      backdropFilter: 'blur(16px)',
                      boxShadow: D
                        ? '0 12px 32px rgba(0,0,0,0.4)'
                        : '0 12px 32px rgba(220,38,38,0.12)',
                    }}
                  >
                    {[
                      {
                        to: '/login',
                        label: language === 'KH' ? 'ចូលគណនី' : 'Login',
                        iconColor: 'text-emerald-500 dark:text-emerald-400',
                        icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />,
                      },
                      {
                        to: '/register',
                        label: language === 'KH' ? 'ចុះឈ្មោះថ្មី' : 'Register',
                        iconColor: 'text-blue-500 dark:text-blue-400',
                        icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />,
                      },
                    ].map(({ to, label, icon, iconColor }, i, arr) => (
                      <Link
                        key={to}
                        to={to}
                        onClick={() => setIsDropdownOpen(false)}
                        className={`flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium transition-colors duration-150 ${
                          D ? 'text-slate-200 hover:bg-primary/10' : 'text-slate-700 hover:bg-primary/5'
                        }`}
                        style={{
                          borderBottom: i < arr.length - 1
                            ? `1px solid ${D ? 'rgba(255,255,255,0.06)' : 'rgba(226,232,240,0.6)'}`
                            : 'none',
                        }}
                      >
                        <svg className={`w-4 h-4 ${iconColor}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          {icon}
                        </svg>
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
              style={{ top: '64px', background: 'rgba(0,0,0,0.25)' }}
              onClick={() => setIsMenuOpen(false)}
            />
            <div
              className="absolute left-3 right-3 z-50 xl:hidden rounded-xl p-3 border border-primary/20"
              style={{
                top: '68px',
                background: D ? 'rgba(15,23,42,0.98)' : 'rgba(255,255,255,0.98)',
                backdropFilter: 'blur(16px)',
                boxShadow: D
                  ? '0 12px 32px rgba(0,0,0,0.4)'
                  : '0 12px 32px rgba(220,38,38,0.12)',
              }}
            >
              {/* Login / Register row */}
              <div
                className="grid grid-cols-2 gap-2 mb-3 pb-3"
                style={{ borderBottom: `1px solid ${D ? 'rgba(255,255,255,0.06)' : 'rgba(226,232,240,0.6)'}` }}
              >
                <Link
                  to="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className={`hdr-btn flex items-center justify-center gap-1.5 py-2 rounded-lg text-sm font-semibold border ${
                    D ? 'bg-primary/20 border-primary/30 text-primary-400' : 'bg-primary/10 border-primary/20 text-primary'
                  }`}
                >
                  <svg className="w-4 h-4 text-emerald-500 dark:text-emerald-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                  </svg>
                  {language === 'KH' ? 'ចូល' : 'Login'}
                </Link>
                <Link
                  to="/register"
                  onClick={() => setIsMenuOpen(false)}
                  className="hdr-btn flex items-center justify-center gap-1.5 py-2 rounded-lg text-sm font-semibold text-white bg-primary hover:bg-primary-600 shadow-sm"
                >
                  <svg className="w-4 h-4 text-amber-200" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                  </svg>
                  {language === 'KH' ? 'ចុះឈ្មោះ' : 'Register'}
                </Link>
              </div>

              {/* Festival selector inside Mobile Menu */}
              <div
                className="mb-3 pb-3"
                style={{ borderBottom: `1px solid ${D ? 'rgba(255,255,255,0.06)' : 'rgba(226,232,240,0.6)'}` }}
              >
                <div className={`text-[11px] font-semibold mb-1.5 px-1 ${D ? 'text-slate-400' : 'text-slate-500'}`}>
                  {language === 'KH' ? 'ពិធីបុណ្យ / ប្រធានបទ' : 'Festival Theme'}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {FESTIVAL_OPTIONS.map((opt) => {
                    const isSelected = activeFestival === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleSelectFestival(opt.id)}
                        className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-amber-500 text-white'
                            : D
                            ? 'bg-white/5 text-slate-300 hover:bg-white/10'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200/70'
                        }`}
                      >
                        <span>{opt.emoji}</span>
                        <span>{language === 'KH' ? opt.labelKH : opt.labelEN}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Nav links */}
              <div className="space-y-0.5">
                {NAV.map(({ to, labelKH, labelEN, icon, iconColor }) => {
                  const active = location.pathname === to;
                  return (
                    <Link
                      key={to}
                      to={to}
                      onClick={() => {
                        setIsMenuOpen(false);
                        if (to === '/') window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                        active ? `${activeText} ${activeBg}` : `${idleText} ${hoverBg}`
                      }`}
                    >
                      <svg className={`w-4 h-4 flex-shrink-0 ${iconColor}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        {icon}
                      </svg>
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