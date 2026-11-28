import React, { useState, useEffect } from 'react';
import { khmer } from '../Translate/khmer';
import { english } from '../Translate/English';

const FESTIVAL_META = {
    normal: {
        badgeKH: '',
        badgeEN: '',
        emoji: '✨',
        file: 'main.cpp',
        cli: './main',
        code: `#include <iostream>
using namespace std;

int main() {
  cout << "Hello, Video Learning!" << endl;
  return 0;
}`,
        outputLines: [
            { text: 'Hello, Video Learning!', className: 'text-emerald-300' },
        ],
    },
    'water-festival': {
        badgeKH: 'សួស្តីពិធីបុណ្យអុំទូក បណ្តែតប្រទីប!',
        badgeEN: 'Happy Khmer Water Festival!',
        emoji: '🚣‍♂️',
        file: 'bon_om_touk.cpp',
        cli: './bon_om_touk',
        code: `#include <iostream>
using namespace std;

int main() {
  cout << "Happy Water Festival!" << endl;
  cout << "សួស្តីពិធីបុណ្យអុំទូក!" << endl;
  return 0;
}`,
        outputLines: [
            { text: 'Happy Water Festival! 🚣‍♂️', className: 'text-amber-300' },
            { text: 'សួស្តីពិធីបុណ្យអុំទូក!', className: 'text-emerald-300' },
        ],
    },
    'khmer-new-year': {
        badgeKH: 'សួស្តីឆ្នាំថ្មី ប្រពៃណីជាតិខ្មែរ!',
        badgeEN: 'Happy Khmer New Year!',
        emoji: '🌸',
        file: 'khmer_new_year.cpp',
        cli: './khmer_new_year',
        code: `#include <iostream>
using namespace std;

int main() {
  cout << "Happy Khmer New Year!" << endl;
  cout << "សួស្តីឆ្នាំថ្មី ប្រពៃណីជាតិខ្មែរ!" << endl;
  return 0;
}`,
        outputLines: [
            { text: 'Happy Khmer New Year! 🌸', className: 'text-amber-300' },
            { text: 'សួស្តីឆ្នាំថ្មី ប្រពៃណីជាតិខ្មែរ!', className: 'text-emerald-300' },
        ],
    },
    'year-end': {
        badgeKH: 'រីករាយបុណ្យចុងឆ្នាំ និងឆ្នាំថ្មី!',
        badgeEN: 'Happy Year-End & Festive Season!',
        emoji: '❄️',
        file: 'year_end.cpp',
        cli: './year_end',
        code: `#include <iostream>
using namespace std;

int main() {
  cout << "Happy Year-End Festive!" << endl;
  cout << "រីករាយបុណ្យចុងឆ្នាំ!" << endl;
  return 0;
}`,
        outputLines: [
            { text: 'Happy Year-End Festive! ❄️', className: 'text-sky-300' },
            { text: 'រីករាយបុណ្យចុងឆ្នាំ!', className: 'text-emerald-300' },
        ],
    },
    'pchum-ben': {
        badgeKH: 'រីករាយពិធីបុណ្យភ្ជុំបិណ្ឌ!',
        badgeEN: 'Peaceful Pchum Ben Festival!',
        emoji: '🪷',
        file: 'pchum_ben.cpp',
        cli: './pchum_ben',
        code: `#include <iostream>
using namespace std;

int main() {
  cout << "Happy Pchum Ben Festival!" << endl;
  cout << "សួស្តីពិធីបុណ្យភ្ជុំបិណ្ឌ!" << endl;
  return 0;
}`,
        outputLines: [
            { text: 'Peaceful Pchum Ben Festival! 🪷', className: 'text-amber-300' },
            { text: 'សួស្តីពិធីបុណ្យភ្ជុំបិណ្ឌ!', className: 'text-emerald-300' },
        ],
    },
};

const HeroSection = ({ language, festivalTheme }) => {
    const t = language === 'EN' ? english : khmer;

    const [activeFestival, setActiveFestival] = useState(() => {
        return festivalTheme || localStorage.getItem('site_festival_theme') || 'normal';
    });

    useEffect(() => {
        if (festivalTheme) {
            setActiveFestival(festivalTheme);
        }
    }, [festivalTheme]);

    useEffect(() => {
        const onStorage = (e) => {
            if (e.key === 'site_festival_theme') {
                setActiveFestival(e.newValue || 'normal');
            }
        };
        const onCustomChange = (e) => {
            if (e.detail) {
                setActiveFestival(e.detail);
            }
        };
        window.addEventListener('storage', onStorage);
        window.addEventListener('festival-theme-change', onCustomChange);
        return () => {
            window.removeEventListener('storage', onStorage);
            window.removeEventListener('festival-theme-change', onCustomChange);
        };
    }, []);

    const currentMeta = FESTIVAL_META[activeFestival] || FESTIVAL_META.normal;
    const isNormal = activeFestival === 'normal';
    const isWaterFestival = activeFestival === 'water-festival';
    const isKhmerNewYear = activeFestival === 'khmer-new-year';
    const isYearEnd = activeFestival === 'year-end';
    const isPchumBen = activeFestival === 'pchum-ben';

    const fullCode = currentMeta.code;

    const [typedCode, setTypedCode] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);
    const [charIndex, setCharIndex] = useState(0);

    useEffect(() => {
        setTypedCode('');
        setCharIndex(0);
        setIsDeleting(false);
    }, [activeFestival]);

    useEffect(() => {
        const typingSpeed = 45;
        const deletingSpeed = 20;
        const pauseDuration = 2500;

        let timeout;

        if (!isDeleting && charIndex < fullCode.length) {
            timeout = setTimeout(() => {
                setTypedCode((prev) => prev + fullCode[charIndex]);
                setCharIndex((prev) => prev + 1);
            }, typingSpeed);
        } else if (!isDeleting && charIndex === fullCode.length) {
            timeout = setTimeout(() => setIsDeleting(true), pauseDuration);
        } else if (isDeleting && charIndex > 0) {
            timeout = setTimeout(() => {
                setTypedCode((prev) => prev.slice(0, -1));
                setCharIndex((prev) => prev - 1);
            }, deletingSpeed);
        } else if (isDeleting && charIndex === 0) {
            setIsDeleting(false);
        }

        return () => clearTimeout(timeout);
    }, [charIndex, isDeleting, fullCode]);

    const highlightCode = (code) => {
        return code.split('\n').map((line, i) => {
            let coloredLine = line
                .replace(/\b(include|using|namespace|int|return|cout|endl|std)\b/g, '<span class="text-amber-400 font-semibold">$1</span>')
                .replace(/(".*?")/g, '<span class="text-rose-300">$1</span>')
                .replace(/(#include)/g, '<span class="text-amber-500">$1</span>');

            return (
                <div key={i} className="flex">
                    <span className="text-slate-600 w-4 text-right mr-3 select-none text-[10px]">{i + 1}</span>
                    <span dangerouslySetInnerHTML={{ __html: coloredLine || ' ' }} />
                </div>
            );
        });
    };

    const KhmerCornerKbach = ({ className = '', colorClass = 'text-amber-500/35 dark:text-amber-400/30' }) => (
        <svg className={`w-24 h-24 pointer-events-none ${colorClass} ${className}`} viewBox="0 0 100 100" fill="none">
            <path
                d="M4 4 H75 C55 4, 48 16, 48 28 C48 16, 36 12, 26 22 C18 30, 22 44, 34 44 C22 44, 16 54, 24 64 C14 58, 4 64, 4 78 Z"
                fill="currentColor"
            />
            <path
                d="M12 12 H55 M12 12 V55"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeDasharray="3 3"
            />
            <circle cx="28" cy="28" r="3" fill="currentColor" />
            <circle cx="14" cy="14" r="2.5" fill="currentColor" />
        </svg>
    );

    const KhmerRacingBoatSVG = ({ hullClass, trimClass, flagClass, delayOffset = 0 }) => {
        const rowersX = [52, 72, 92, 112, 132, 152, 172, 192];

        return (
            <svg className="w-64 h-24 overflow-visible" viewBox="0 0 280 86" fill="none">
                <path
                    d="M16 54 Q 46 72, 140 72 Q 232 72, 258 50 Q 272 34, 266 16 Q 260 22, 256 28 Q 248 44, 220 55 Q 140 60, 56 55 Q 24 44, 12 22 Q 6 34, 16 54 Z"
                    className={hullClass}
                />
                <path
                    d="M24 56 Q 140 65, 250 54"
                    className={trimClass}
                    strokeWidth="2"
                    strokeLinecap="round"
                />
                <path
                    d="M36 60 Q 140 68, 238 58"
                    className={trimClass}
                    strokeWidth="1"
                    strokeDasharray="4 4"
                />

                <g className="animate-dancer">
                    <circle cx="226" cy="36" r="4" className="fill-amber-200 stroke-amber-700" strokeWidth="1.2" />
                    <path d="M223 32 L226 25 L229 32 Z" className="fill-amber-400" />
                    <path d="M226 40 L226 51" className="stroke-amber-500" strokeWidth="3.2" strokeLinecap="round" />
                    <path d="M226 43 L219 37 M226 43 L233 38" className="stroke-amber-200" strokeWidth="2" strokeLinecap="round" />
                </g>

                {rowersX.map((x, idx) => (
                    <g key={idx}>
                        <circle
                            cx={x}
                            cy="40"
                            r="4.2"
                            className="fill-amber-200 dark:fill-amber-100 stroke-slate-800"
                            strokeWidth="1.2"
                        />
                        <path
                            d={`M${x} 44.5 L${x - 1} 55`}
                            className="stroke-slate-900 dark:stroke-white"
                            strokeWidth="3.6"
                            strokeLinecap="round"
                        />
                        <path
                            d={`M${x - 2} 45 L${x + 2} 51`}
                            className="stroke-rose-500"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                        />
                        <g
                            className="animate-oar"
                            style={{ animationDelay: `${idx * 0.07 + delayOffset}s` }}
                        >
                            <path
                                d={`M${x} 47 L${x - 6} 53`}
                                className="stroke-amber-200 dark:stroke-amber-100"
                                strokeWidth="2.2"
                                strokeLinecap="round"
                            />
                            <path
                                d={`M${x - 5} 51 L${x - 12} 73`}
                                className="stroke-amber-500"
                                strokeWidth="2.2"
                                strokeLinecap="round"
                            />
                            <ellipse
                                cx={x - 13}
                                cy="74"
                                rx="2.6"
                                ry="5.2"
                                transform={`rotate(-18 ${x - 13} 74)`}
                                className="fill-amber-500"
                            />
                        </g>
                    </g>
                ))}

                <path d="M254 36 L254 13 L274 19 L254 25" className={flagClass} />
            </svg>
        );
    };

    const RumduolFlowerSVG = ({ className = '' }) => (
        <svg className={`w-12 h-12 ${className}`} viewBox="0 0 64 64" fill="none">
            {[0, 60, 120, 180, 240, 300].map((deg) => (
                <ellipse
                    key={deg}
                    cx="32"
                    cy="17"
                    rx="6"
                    ry="12"
                    transform={`rotate(${deg} 32 32)`}
                    className="fill-amber-200/80 dark:fill-amber-300/65 stroke-amber-500/50"
                    strokeWidth="1.2"
                />
            ))}
            <circle cx="32" cy="32" r="6.5" className="fill-amber-400" />
        </svg>
    );

    const sectionSurfaceClass = isNormal
        ? 'bg-white dark:bg-slate-950'
        : isYearEnd
        ? 'bg-slate-50/90 dark:bg-slate-950 border-y border-sky-400/20'
        : 'bg-[#fffdf9] dark:bg-slate-950 border-y border-amber-500/20';

    const accentWordClass = isYearEnd
        ? 'text-sky-600 dark:text-sky-400'
        : isNormal
        ? 'text-primary'
        : 'text-amber-600 dark:text-amber-400';

    return (
        <section
            style={{ fontFamily: "'Kantumruy Pro', 'Battambang', 'Times New Roman', serif" }}
            className={`relative overflow-hidden py-20 lg:py-28 transition-colors duration-300 ${sectionSurfaceClass}`}
        >
            <style>{`
                @keyframes raceBoatFast {
                    0% { transform: translateX(-310px) translateY(0px) rotate(0deg); }
                    25% { transform: translateX(26vw) translateY(-3px) rotate(-1.2deg); }
                    50% { transform: translateX(52vw) translateY(1px) rotate(1deg); }
                    75% { transform: translateX(78vw) translateY(-3px) rotate(-1.2deg); }
                    100% { transform: translateX(118vw) translateY(0px) rotate(0deg); }
                }
                @keyframes raceBoatSecond {
                    0% { transform: translateX(-350px) translateY(0px) rotate(0deg); }
                    25% { transform: translateX(24vw) translateY(-2.5px) rotate(-1deg); }
                    50% { transform: translateX(50vw) translateY(1.5px) rotate(1deg); }
                    75% { transform: translateX(75vw) translateY(-2.5px) rotate(-1deg); }
                    100% { transform: translateX(118vw) translateY(0px) rotate(0deg); }
                }
                @keyframes pratipDrift {
                    0% { transform: translateX(-200px) translateY(0px); }
                    50% { transform: translateX(50vw) translateY(-4px); }
                    100% { transform: translateX(115vw) translateY(0px); }
                }
                @keyframes oarSwing {
                    0%, 100% { transform: rotate(-16deg); }
                    50% { transform: rotate(24deg); }
                }
                @keyframes dancerBounce {
                    0%, 100% { transform: translateY(0px) rotate(-3deg); }
                    50% { transform: translateY(-2.5px) rotate(3deg); }
                }
                @keyframes waveSlow {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                @keyframes waveFast {
                    0% { transform: translateX(-50%); }
                    100% { transform: translateX(0); }
                }
                @keyframes lanternRise {
                    0% { transform: translateY(80px) translateX(0px) scale(0.85); opacity: 0; }
                    15% { opacity: 0.85; }
                    50% { transform: translateY(-180px) translateX(14px) scale(1); }
                    85% { opacity: 0.75; }
                    100% { transform: translateY(-440px) translateX(-10px) scale(1.08); opacity: 0; }
                }
                @keyframes fireworkPop {
                    0% { transform: scale(0.15); opacity: 0; }
                    20% { opacity: 0.95; }
                    100% { transform: scale(1.45); opacity: 0; }
                }
                @keyframes moonPulse {
                    0%, 100% { transform: scale(1); opacity: 0.75; }
                    50% { transform: scale(1.04); opacity: 0.95; }
                }
                @keyframes snowDropHero {
                    0% { transform: translateY(-40px) translateX(0px); opacity: 0; }
                    15% { opacity: 0.85; }
                    50% { transform: translateY(260px) translateX(18px); opacity: 0.75; }
                    85% { opacity: 0.7; }
                    100% { transform: translateY(620px) translateX(-14px); opacity: 0; }
                }
                @keyframes flowerSway {
                    0%, 100% { transform: translateY(0px) rotate(-4deg); }
                    50% { transform: translateY(-8px) rotate(5deg); }
                }
                .animate-race-boat-1 { animation: raceBoatFast 15s linear infinite; }
                .animate-race-boat-2 { animation: raceBoatSecond 17.5s linear infinite 1.2s; }
                .animate-pratip { animation: pratipDrift 28s linear infinite; }
                .animate-oar {
                    transform-box: fill-box;
                    transform-origin: 70% 10%;
                    animation: oarSwing 0.65s ease-in-out infinite;
                }
                .animate-dancer {
                    transform-box: fill-box;
                    transform-origin: bottom center;
                    animation: dancerBounce 0.65s ease-in-out infinite;
                }
                .animate-wave-slow { animation: waveSlow 16s linear infinite; }
                .animate-wave-fast { animation: waveFast 10s linear infinite; }
                .animate-lantern-a { animation: lanternRise 11s ease-in-out infinite; }
                .animate-lantern-b { animation: lanternRise 14s ease-in-out infinite 3.5s; }
                .animate-lantern-c { animation: lanternRise 12.5s ease-in-out infinite 7s; }
                .animate-firework-a { animation: fireworkPop 3.8s cubic-bezier(0.16, 1, 0.3, 1) infinite; }
                .animate-firework-b { animation: fireworkPop 4.5s cubic-bezier(0.16, 1, 0.3, 1) infinite 1.8s; }
                .animate-moon { animation: moonPulse 6s ease-in-out infinite; }
                .animate-snow-hero { animation: snowDropHero 8s linear infinite; }
                .animate-flower-sway { animation: flowerSway 4.2s ease-in-out infinite; }
            `}</style>

            {/* ─── ១. បុណ្យអុំទូក (Water Festival) ─── */}
            {isWaterFestival && (
                <>
                    <KhmerCornerKbach className="absolute top-2 left-2 z-10" />
                    <KhmerCornerKbach className="absolute top-2 right-2 z-10 scale-x-[-1]" />
                    <KhmerCornerKbach className="absolute bottom-2 left-2 z-10 scale-y-[-1]" />
                    <KhmerCornerKbach className="absolute bottom-2 right-2 z-10 scale-[-1]" />

                    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
                        <div className="absolute top-8 right-[14%] w-24 h-24 animate-moon">
                            <div className="absolute inset-0 rounded-full bg-amber-300/25 dark:bg-amber-400/15 blur-xl"></div>
                            <svg viewBox="0 0 100 100" className="relative w-full h-full">
                                <circle cx="50" cy="50" r="30" className="fill-amber-200/70 dark:fill-amber-300/45" />
                                <circle cx="40" cy="42" r="5" className="fill-amber-300/45 dark:fill-amber-200/25" />
                                <circle cx="60" cy="58" r="7" className="fill-amber-300/40 dark:fill-amber-200/20" />
                            </svg>
                        </div>

                        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-[520px] max-w-full opacity-[0.07] dark:opacity-[0.09]">
                            <svg viewBox="0 0 500 140" className="w-full h-auto fill-amber-900 dark:fill-amber-300">
                                <path d="M235 120 L242 40 L250 15 L258 40 L265 120 Z" />
                                <path d="M180 120 L186 58 L193 38 L200 58 L206 120 Z" />
                                <path d="M294 120 L300 58 L307 38 L314 58 L320 120 Z" />
                                <path d="M125 120 L130 75 L136 58 L142 75 L147 120 Z" />
                                <path d="M353 120 L358 75 L364 58 L370 75 L375 120 Z" />
                                <rect x="90" y="95" width="320" height="25" />
                                <rect x="60" y="112" width="380" height="18" />
                            </svg>
                        </div>

                        <div className="absolute top-10 left-[12%] w-28 h-28 animate-firework-a">
                            <svg viewBox="0 0 120 120" className="w-full h-full">
                                <circle cx="60" cy="60" r="3" className="fill-amber-400/75" />
                                {[...Array(12)].map((_, i) => {
                                    const angle = (i * 30 * Math.PI) / 180;
                                    const x2 = 60 + 46 * Math.cos(angle);
                                    const y2 = 60 + 46 * Math.sin(angle);
                                    const colorClass = i % 2 === 0 ? 'stroke-amber-400/55' : 'stroke-rose-500/50';
                                    return (
                                        <g key={i}>
                                            <line x1="60" y1="60" x2={x2} y2={y2} className={colorClass} strokeWidth="2" strokeDasharray="3 6" strokeLinecap="round" />
                                            <circle cx={x2} cy={y2} r="2" className="fill-amber-300/75" />
                                        </g>
                                    );
                                })}
                            </svg>
                        </div>

                        <div className="absolute top-16 right-[38%] w-24 h-24 animate-firework-b">
                            <svg viewBox="0 0 120 120" className="w-full h-full">
                                {[...Array(10)].map((_, i) => {
                                    const angle = (i * 36 * Math.PI) / 180;
                                    const x2 = 60 + 42 * Math.cos(angle);
                                    const y2 = 60 + 42 * Math.sin(angle);
                                    return (
                                        <g key={i}>
                                            <line x1="60" y1="60" x2={x2} y2={y2} className="stroke-amber-400/50 dark:stroke-amber-300/45" strokeWidth="2" strokeDasharray="2 6" strokeLinecap="round" />
                                            <circle cx={x2} cy={y2} r="2" className="fill-rose-400/65" />
                                        </g>
                                    );
                                })}
                            </svg>
                        </div>

                        <div className="absolute bottom-28 left-[8%] animate-lantern-a">
                            <div className="relative">
                                <div className="absolute inset-0 bg-amber-400/35 blur-md rounded-full"></div>
                                <svg className="relative w-8 h-10 text-amber-500/80" viewBox="0 0 32 36" fill="currentColor">
                                    <path d="M16 4 C22 10, 26 18, 16 28 C6 18, 10 10, 16 4 Z" />
                                    <path d="M8 14 C4 18, 6 24, 14 28 C10 22, 10 18, 8 14 Z" opacity="0.75" />
                                    <path d="M24 14 C28 18, 26 24, 18 28 C22 22, 22 18, 24 14 Z" opacity="0.75" />
                                    <rect x="11" y="29" width="10" height="2.5" rx="1" fill="#b45309" />
                                </svg>
                            </div>
                        </div>

                        <div className="absolute bottom-24 left-[44%] animate-lantern-b">
                            <div className="relative">
                                <div className="absolute inset-0 bg-rose-400/30 blur-md rounded-full"></div>
                                <svg className="relative w-7 h-9 text-rose-500/70" viewBox="0 0 32 36" fill="currentColor">
                                    <path d="M16 4 C22 10, 26 18, 16 28 C6 18, 10 10, 16 4 Z" />
                                    <rect x="11" y="29" width="10" height="2.5" rx="1" fill="#be123c" />
                                </svg>
                            </div>
                        </div>

                        <div className="absolute bottom-32 right-[10%] animate-lantern-c">
                            <div className="relative">
                                <div className="absolute inset-0 bg-amber-300/35 blur-md rounded-full"></div>
                                <svg className="relative w-8 h-10 text-amber-400/80" viewBox="0 0 32 36" fill="currentColor">
                                    <path d="M16 4 C22 10, 26 18, 16 28 C6 18, 10 10, 16 4 Z" />
                                    <path d="M8 14 C4 18, 6 24, 14 28 C10 22, 10 18, 8 14 Z" opacity="0.75" />
                                    <path d="M24 14 C28 18, 26 24, 18 28 C22 22, 22 18, 24 14 Z" opacity="0.75" />
                                    <rect x="11" y="29" width="10" height="2.5" rx="1" fill="#b45309" />
                                </svg>
                            </div>
                        </div>

                        <div className="absolute bottom-16 left-0 animate-pratip opacity-85">
                            <div className="relative">
                                <div className="absolute -inset-2 bg-amber-400/25 blur-lg rounded-full"></div>
                                <svg className="relative w-28 h-20" viewBox="0 0 140 90" fill="none">
                                    <path d="M14 66 Q70 82 126 66 L112 52 L28 52 Z" className="fill-amber-600/80 dark:fill-amber-500/75" />
                                    <rect x="46" y="32" width="48" height="20" rx="2" className="fill-amber-200/85 stroke-amber-500" strokeWidth="1.5" />
                                    <path d="M70 8 L82 32 L58 32 Z" className="fill-amber-500" />
                                    <path d="M52 16 L60 32 L44 32 Z" className="fill-rose-500/85" />
                                    <path d="M88 16 L96 32 L80 32 Z" className="fill-rose-500/85" />
                                    <circle cx="70" cy="42" r="5" className="fill-amber-400" />
                                    <circle cx="32" cy="52" r="5.5" className="fill-rose-400/85" />
                                    <circle cx="108" cy="52" r="5.5" className="fill-rose-400/85" />
                                </svg>
                            </div>
                        </div>

                        <div className="absolute bottom-3 left-0 w-[200%] h-9 flex animate-wave-slow opacity-25 dark:opacity-15">
                            <svg className="w-1/2 h-full text-sky-500" viewBox="0 0 1200 40" preserveAspectRatio="none">
                                <path d="M0,18 Q150,4 300,18 T600,18 T900,18 T1200,18 L1200,40 L0,40 Z" fill="currentColor" />
                            </svg>
                            <svg className="w-1/2 h-full text-sky-500" viewBox="0 0 1200 40" preserveAspectRatio="none">
                                <path d="M0,18 Q150,4 300,18 T600,18 T900,18 T1200,18 L1200,40 L0,40 Z" fill="currentColor" />
                            </svg>
                        </div>

                        <div className="absolute bottom-11 left-0 animate-race-boat-1 opacity-90">
                            <KhmerRacingBoatSVG hullClass="fill-amber-700/80 dark:fill-amber-500/80" trimClass="stroke-amber-300" flagClass="fill-rose-600/90" delayOffset={0} />
                        </div>

                        <div className="absolute bottom-3 left-0 animate-race-boat-2 opacity-90">
                            <KhmerRacingBoatSVG hullClass="fill-rose-800/80 dark:fill-rose-500/80" trimClass="stroke-amber-400" flagClass="fill-sky-500/90" delayOffset={0.25} />
                        </div>

                        <div className="absolute bottom-0 left-0 w-[200%] h-7 flex animate-wave-fast opacity-35 dark:opacity-25">
                            <svg className="w-1/2 h-full text-sky-400" viewBox="0 0 1200 40" preserveAspectRatio="none">
                                <path d="M0,22 Q150,8 300,22 T600,22 T900,22 T1200,22 L1200,40 L0,40 Z" fill="currentColor" />
                            </svg>
                            <svg className="w-1/2 h-full text-sky-400" viewBox="0 0 1200 40" preserveAspectRatio="none">
                                <path d="M0,22 Q150,8 300,22 T600,22 T900,22 T1200,22 L1200,40 L0,40 Z" fill="currentColor" />
                            </svg>
                        </div>
                    </div>
                </>
            )}

            {/* ─── ២. បុណ្យចូលឆ្នាំខ្មែរ (Khmer New Year) ─── */}
            {isKhmerNewYear && (
                <>
                    <KhmerCornerKbach className="absolute top-2 left-2 z-10 text-amber-500/45" />
                    <KhmerCornerKbach className="absolute top-2 right-2 z-10 scale-x-[-1] text-amber-500/45" />
                    <KhmerCornerKbach className="absolute bottom-2 left-2 z-10 scale-y-[-1] text-amber-500/45" />
                    <KhmerCornerKbach className="absolute bottom-2 right-2 z-10 scale-[-1] text-amber-500/45" />

                    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
                        <RumduolFlowerSVG className="absolute top-14 left-[14%] animate-flower-sway opacity-80" />
                        <RumduolFlowerSVG className="absolute top-24 right-[38%] animate-flower-sway opacity-70" />
                        <RumduolFlowerSVG className="absolute bottom-20 left-[10%] animate-flower-sway opacity-75" />
                        <RumduolFlowerSVG className="absolute bottom-24 right-[12%] animate-flower-sway opacity-80" />

                        <div className="absolute top-10 left-[12%] w-28 h-28 animate-firework-a">
                            <svg viewBox="0 0 120 120" className="w-full h-full">
                                <circle cx="60" cy="60" r="3" className="fill-amber-400/75" />
                                {[...Array(12)].map((_, i) => {
                                    const angle = (i * 30 * Math.PI) / 180;
                                    const x2 = 60 + 44 * Math.cos(angle);
                                    const y2 = 60 + 44 * Math.sin(angle);
                                    return (
                                        <line key={i} x1="60" y1="60" x2={x2} y2={y2} className="stroke-amber-400/50" strokeWidth="2" strokeDasharray="3 6" strokeLinecap="round" />
                                    );
                                })}
                            </svg>
                        </div>
                    </div>
                </>
            )}

            {/* ─── ៣. ចុងឆ្នាំ / បុណ្យណូអែល (Year-End / Festive) ─── */}
            {isYearEnd && (
                <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
                    {[
                        { left: '8%', delay: '0s', size: 'text-base' },
                        { left: '20%', delay: '1.8s', size: 'text-xs' },
                        { left: '34%', delay: '3.4s', size: 'text-sm' },
                        { left: '50%', delay: '0.9s', size: 'text-base' },
                        { left: '66%', delay: '2.7s', size: 'text-xs' },
                        { left: '78%', delay: '4.2s', size: 'text-sm' },
                        { left: '90%', delay: '1.2s', size: 'text-base' },
                    ].map((flake, idx) => (
                        <span
                            key={idx}
                            style={{ left: flake.left, animationDelay: flake.delay }}
                            className={`absolute top-0 animate-snow-hero text-sky-400/65 dark:text-sky-300/55 ${flake.size}`}
                        >
                            ❄
                        </span>
                    ))}
                </div>
            )}

            {/* ─── ៤. បុណ្យភ្ជុំបិណ្ឌ (Pchum Ben) ─── */}
            {isPchumBen && (
                <>
                    <KhmerCornerKbach className="absolute top-2 left-2 z-10 text-amber-600/30 dark:text-amber-400/25" />
                    <KhmerCornerKbach className="absolute top-2 right-2 z-10 scale-x-[-1] text-amber-600/30 dark:text-amber-400/25" />
                    <KhmerCornerKbach className="absolute bottom-2 left-2 z-10 scale-y-[-1] text-amber-600/30 dark:text-amber-400/25" />
                    <KhmerCornerKbach className="absolute bottom-2 right-2 z-10 scale-[-1] text-amber-600/30 dark:text-amber-400/25" />

                    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
                        <div className="absolute bottom-24 left-[12%] animate-lantern-a">
                            <div className="relative">
                                <div className="absolute inset-0 bg-amber-400/30 blur-md rounded-full"></div>
                                <svg className="relative w-8 h-10 text-amber-500/75" viewBox="0 0 32 36" fill="currentColor">
                                    <path d="M16 4 C22 10, 26 18, 16 28 C6 18, 10 10, 16 4 Z" />
                                    <rect x="11" y="29" width="10" height="2.5" rx="1" fill="#b45309" />
                                </svg>
                            </div>
                        </div>
                        <div className="absolute bottom-28 right-[14%] animate-lantern-b">
                            <div className="relative">
                                <div className="absolute inset-0 bg-amber-300/30 blur-md rounded-full"></div>
                                <svg className="relative w-8 h-10 text-amber-400/75" viewBox="0 0 32 36" fill="currentColor">
                                    <path d="M16 4 C22 10, 26 18, 16 28 C6 18, 10 10, 16 4 Z" />
                                    <rect x="11" y="29" width="10" height="2.5" rx="1" fill="#b45309" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </>
            )}

            {/* ─── មាតិកាដើម (Main Content) ─── */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    
                    {/* ─── ផ្នែកខាងឆ្វេង (Content) ─── */}
                    <div className="space-y-8 text-center lg:text-left">
                        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
                            <span className="inline-flex items-center space-x-2 bg-amber-500/10 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300 text-xs font-semibold px-3.5 py-1 rounded-full border border-amber-500/30">
                                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
                                <span>{language === 'EN' ? 'Video Learning Platform' : 'វេទិកាការសិក្សាវីដេអូ'}</span>
                            </span>

                            {!isNormal && (
                                <span className="inline-flex items-center space-x-1.5 bg-gradient-to-r from-amber-500/15 to-rose-500/15 text-rose-700 dark:text-amber-200 text-xs font-semibold px-3.5 py-1 rounded-full border border-amber-400/40 shadow-2xs">
                                    <span>{currentMeta.emoji}</span>
                                    <span>{language === 'EN' ? currentMeta.badgeEN : currentMeta.badgeKH}</span>
                                </span>
                            )}
                        </div>
                        
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white leading-[1.2] tracking-tight">
                            {language === 'EN' ? (
                                <>Master New Skills Through <span className={accentWordClass}>Video Lessons</span></>
                            ) : (
                                <>ស្វែងយល់ជំនាញថ្មីៗតាមរយៈ <span className={accentWordClass}>វីដេអូមេរៀន</span></>
                            )}
                        </h1>
                        
                        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-xl mx-auto lg:mx-0 font-normal leading-relaxed">
                            {language === 'EN' 
                                ? 'Explore high-quality video courses taught by expert instructors. Learn at your own pace, anytime and anywhere.' 
                                : 'ស្វែងរកវគ្គសិក្សាវីដេអូគុណភាពខ្ពស់ បង្រៀនដោយគ្រូជំនាញៗ។ សិក្សាដោយខ្លួនឯង គ្រប់ពេលវេលា និងគ្រប់ទីកន្លែង។'}
                        </p>
                        
                        <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 pt-2">
                            <a 
                                href="#lessons" 
                                className="group inline-flex items-center justify-center bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-700 hover:to-amber-600 text-white font-bold px-8 py-3.5 rounded-xl shadow-md shadow-amber-500/20 border border-amber-400/40 transition-all duration-300 text-sm"
                            >
                                {t.startBtn}
                                <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
                            </a>
                            <a 
                                href="#about" 
                                className="inline-flex items-center justify-center bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm hover:bg-amber-50/60 dark:hover:bg-slate-800 text-slate-800 dark:text-amber-100 font-bold px-8 py-3.5 rounded-xl transition-all duration-300 text-sm border border-amber-500/30"
                            >
                                {t.exploreBtn}
                            </a>
                        </div>
                    </div>

                    {/* ─── ផ្នែកខាងស្តាំ (iPhone 15 Pro Max Mockup) ─── */}
                    <div className="flex justify-center lg:justify-end">
                        <div className="relative w-[300px] h-[620px] bg-gradient-to-b from-amber-300 via-amber-500 to-amber-300 dark:from-amber-600 dark:via-amber-500 dark:to-amber-700 rounded-[3.5rem] p-[3px] shadow-[0_20px_50px_rgba(217,119,6,0.25)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.85)]">
                            
                            <div className="absolute -inset-4 bg-amber-500/15 blur-2xl rounded-[4rem] -z-10"></div>

                            <div className="absolute top-[140px] -left-[3px] w-[4px] h-8 bg-amber-500 rounded-l-md"></div>
                            <div className="absolute top-[190px] -left-[3px] w-[4px] h-14 bg-amber-500 rounded-l-md"></div>
                            <div className="absolute top-[260px] -left-[3px] w-[4px] h-14 bg-amber-500 rounded-l-md"></div>
                            <div className="absolute top-[210px] -right-[3px] w-[4px] h-20 bg-amber-500 rounded-r-md"></div>

                            <div className="relative w-full h-full bg-black rounded-[3.3rem] overflow-hidden border border-amber-400/30 flex flex-col">
                                
                                <div className="absolute top-3 left-1/2 -translate-x-1/2 w-28 h-7 bg-black rounded-full z-50 flex items-center justify-end px-2.5 shadow-md">
                                    <div className="w-2.5 h-2.5 bg-gray-900 rounded-full border border-gray-800"></div>
                                </div>

                                <div className="absolute inset-0 bg-[#0d1117]"></div>

                                <div className="relative z-10 flex justify-between items-center px-6 pt-4 pb-2 text-[12px] font-semibold text-slate-300">
                                    <span>9:41</span>
                                    <div className="flex items-center gap-1.5">
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M2 22h20V2z"/></svg>
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10zm0-2c-4.418 0-8-3.582-8-8s3.582-8 8-8 8 3.582 8 8-3.582 8-8 8zM12 4c-4.418 0-8 3.582-8 8s3.582 8 8 8 8-3.582 8-8-3.582-8-8-8z"/></svg>
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17 4h-3V2h-4v2H7v18h10V4zm-2 16H9V6h6v14z"/></svg>
                                    </div>
                                </div>

                                <div className="flex-1 px-4 pt-2 pb-2 flex flex-col relative z-10">
                                    
                                    <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800/80">
                                        <div className="flex items-center gap-1.5">
                                            <div className="w-2.5 h-2.5 rounded-full bg-red-500/80"></div>
                                            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></div>
                                            <div className="w-2.5 h-2.5 rounded-full bg-green-500/80"></div>
                                        </div>
                                        <span className="text-[10px] font-mono text-amber-300/90 bg-slate-900/80 px-2 py-0.5 rounded-md border border-amber-500/30">
                                            {currentMeta.file}
                                        </span>
                                    </div>

                                    <div className="flex-1 font-mono text-[11px] leading-relaxed text-slate-300 relative overflow-hidden">
                                        {highlightCode(typedCode)}
                                        <span className="inline-block w-1.5 h-3.5 bg-amber-400 animate-pulse ml-0.5 align-middle"></span>
                                    </div>

                                    <div className="mt-2 bg-black/40 rounded-lg p-3 border border-amber-500/20">
                                        <div className="text-[10px] text-slate-500 mb-1.5 flex items-center gap-1.5">
                                            <span className="relative flex h-1.5 w-1.5">
                                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                                                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-amber-500"></span>
                                            </span>
                                            Terminal
                                        </div>
                                        <div className="text-emerald-400 font-mono text-[10px]">
                                            <span className="text-slate-500 mr-1">$</span>{currentMeta.cli}
                                            {currentMeta.outputLines.map((line, idx) => (
                                                <React.Fragment key={idx}>
                                                    <br />
                                                    <span className={line.className}>{line.text}</span>
                                                </React.Fragment>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="relative z-10 bg-black/60 backdrop-blur-lg border-t border-amber-500/20 px-8 py-4 flex justify-between items-center mt-auto">
                                    <div className="flex flex-col items-center text-amber-400 gap-1 cursor-pointer">
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>
                                        <span className="text-[9px] font-medium">Home</span>
                                    </div>
                                    <div className="flex flex-col items-center text-slate-400 hover:text-white transition-colors gap-1 cursor-pointer">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                                        <span className="text-[9px] font-medium">Courses</span>
                                    </div>
                                    <div className="flex flex-col items-center text-slate-400 hover:text-white transition-colors gap-1 cursor-pointer">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                                        <span className="text-[9px] font-medium">Profile</span>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default HeroSection;