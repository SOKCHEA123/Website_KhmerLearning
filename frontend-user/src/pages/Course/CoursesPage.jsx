import React, { useState, useEffect } from 'react';
import { khmer } from '../../Translate/khmer';
import { english } from '../../Translate/English';
import { lessonList } from './CourseList';
import CourseCard from './CourseCard';

const FESTIVAL_COURSES_META = {
    normal: {
        emoji: '✨',
        badgeKH: '',
        badgeEN: '',
    },
    'water-festival': {
        emoji: '🚣‍♂️',
        badgeKH: 'សួស្តីពិធីបុណ្យអុំទូក បណ្តែតប្រទីប!',
        badgeEN: 'Happy Khmer Water Festival!',
    },
    'khmer-new-year': {
        emoji: '🌸',
        badgeKH: 'សួស្តីឆ្នាំថ្មី ប្រពៃណីជាតិខ្មែរ!',
        badgeEN: 'Happy Khmer New Year!',
    },
    'year-end': {
        emoji: '❄️',
        badgeKH: 'រីករាយបុណ្យចុងឆ្នាំ និងឆ្នាំថ្មី!',
        badgeEN: 'Happy Year-End & Festive Season!',
    },
    'pchum-ben': {
        emoji: '🪷',
        badgeKH: 'រីករាយពិធីបុណ្យភ្ជុំបិណ្ឌ!',
        badgeEN: 'Peaceful Pchum Ben Festival!',
    },
};

const CoursesPage = ({ language, festivalTheme }) => {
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

    const isNormal = activeFestival === 'normal';
    const isWaterFestival = activeFestival === 'water-festival';
    const isKhmerNewYear = activeFestival === 'khmer-new-year';
    const isYearEnd = activeFestival === 'year-end';
    const isPchumBen = activeFestival === 'pchum-ben';
    const festMeta = FESTIVAL_COURSES_META[activeFestival] || FESTIVAL_COURSES_META.normal;

    const KhmerCornerKbach = ({ className = '' }) => (
        <svg className={`w-20 h-20 text-amber-500/30 dark:text-amber-400/25 pointer-events-none ${className}`} viewBox="0 0 100 100" fill="none">
            <path
                d="M4 4 H75 C55 4, 48 16, 48 28 C48 16, 36 12, 26 22 C18 30, 22 44, 34 44 C22 44, 16 54, 24 64 C14 58, 4 64, 4 78 Z"
                fill="currentColor"
            />
            <circle cx="28" cy="28" r="3" fill="currentColor" />
        </svg>
    );

    const CourseRacingBoatSVG = ({ hullClass, trimClass, flagClass, delayOffset = 0 }) => {
        const rowersX = [48, 68, 88, 108, 128, 148, 168, 188];
        return (
            <svg className="w-52 h-16 overflow-visible" viewBox="0 0 260 72" fill="none">
                <path
                    d="M14 44 Q 40 58, 130 58 Q 220 58, 244 40 Q 254 28, 250 17 Q 238 33, 210 43 Q 130 48, 50 43 Q 20 33, 8 18 Q 3 28, 14 44 Z"
                    className={hullClass}
                />
                <path d="M22 46 Q 130 53, 238 44" className={trimClass} strokeWidth="1.6" strokeLinecap="round" />
                {rowersX.map((x, idx) => (
                    <g key={idx}>
                        <circle cx={x} cy="31" r="3.8" className="fill-amber-200 stroke-slate-800" strokeWidth="1.1" />
                        <path d={`M${x} 35 L${x - 1} 44`} className="stroke-slate-900 dark:stroke-white" strokeWidth="3.2" strokeLinecap="round" />
                        <g className="cp-oar" style={{ animationDelay: `${idx * 0.07 + delayOffset}s` }}>
                            <path d={`M${x - 4} 40 L${x - 11} 60`} className="stroke-amber-500" strokeWidth="2" strokeLinecap="round" />
                        </g>
                    </g>
                ))}
                <path d="M242 28 L242 10 L258 15 L242 20" className={flagClass} />
            </svg>
        );
    };

    const pageSurfaceClass = isNormal
        ? 'bg-gray-50 dark:bg-gray-900'
        : isYearEnd
        ? 'bg-sky-50/40 dark:bg-gray-950'
        : 'bg-[#fffdf9] dark:bg-gray-950';

    return (
        <div
            style={!isNormal ? { fontFamily: "'Kantumruy Pro', 'Battambang', 'Times New Roman', serif" } : undefined}
            className={`relative overflow-hidden min-h-screen pb-24 transition-colors duration-300 ${pageSurfaceClass}`}
        >
            <style>{`
                @keyframes cpBoatMove1 {
                    0% { transform: translateX(-280px) translateY(0px); }
                    50% { transform: translateX(52vw) translateY(-2.5px); }
                    100% { transform: translateX(118vw) translateY(0px); }
                }
                @keyframes cpBoatMove2 {
                    0% { transform: translateX(-320px) translateY(0px); }
                    50% { transform: translateX(50vw) translateY(1.5px); }
                    100% { transform: translateX(118vw) translateY(0px); }
                }
                @keyframes cpOarSwing {
                    0%, 100% { transform: rotate(-15deg); }
                    50% { transform: rotate(22deg); }
                }
                @keyframes cpWaveFlow {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                @keyframes cpSnowFall {
                    0% { transform: translateY(-30px) translateX(0px); opacity: 0; }
                    20% { opacity: 0.8; }
                    80% { opacity: 0.75; }
                    100% { transform: translateY(720px) translateX(14px); opacity: 0; }
                }
                @keyframes cpPetalFloat {
                    0%, 100% { transform: translateY(0px) rotate(-5deg); }
                    50% { transform: translateY(-7px) rotate(6deg); }
                }
                @keyframes cpLanternRise {
                    0% { transform: translateY(40px) scale(0.85); opacity: 0; }
                    20% { opacity: 0.8; }
                    80% { opacity: 0.7; }
                    100% { transform: translateY(-320px) scale(1.05); opacity: 0; }
                }
                .cp-boat-1 { animation: cpBoatMove1 16s linear infinite; }
                .cp-boat-2 { animation: cpBoatMove2 18.5s linear infinite 1.2s; }
                .cp-oar {
                    transform-box: fill-box;
                    transform-origin: 70% 10%;
                    animation: cpOarSwing 0.65s ease-in-out infinite;
                }
                .cp-wave { animation: cpWaveFlow 13s linear infinite; }
                .cp-snow { animation: cpSnowFall 8.5s linear infinite; }
                .cp-petal { animation: cpPetalFloat 4s ease-in-out infinite; }
                .cp-lantern { animation: cpLanternRise 12s ease-in-out infinite; }
            `}</style>

            {/* ─── ក្បាច់ជ្រុងសម្រាប់ពិធីបុណ្យខ្មែរ ─── */}
            {(isWaterFestival || isKhmerNewYear || isPchumBen) && (
                <>
                    <KhmerCornerKbach className="fixed top-16 left-1 z-10" />
                    <KhmerCornerKbach className="fixed top-16 right-1 z-10 scale-x-[-1]" />
                </>
            )}

            {/* ─── ផ្ទាំង Animation តាមពិធីបុណ្យ ─── */}
            {!isNormal && (
                <div className="pointer-events-none fixed inset-0 overflow-hidden select-none z-0">
                    {isWaterFestival && (
                        <>
                            <div className="absolute top-20 right-[10%] w-20 h-20 rounded-full bg-amber-200/35 dark:bg-amber-300/20 blur-xs" />

                            <div className="absolute bottom-24 left-[12%] cp-lantern">
                                <svg className="w-7 h-9 text-amber-500/70" viewBox="0 0 32 36" fill="currentColor">
                                    <path d="M16 4 C22 10, 26 18, 16 28 C6 18, 10 10, 16 4 Z" />
                                    <rect x="11" y="29" width="10" height="2.5" rx="1" fill="#b45309" />
                                </svg>
                            </div>

                            <div className="absolute bottom-8 left-0 cp-boat-1 opacity-80">
                                <CourseRacingBoatSVG
                                    hullClass="fill-amber-700/75 dark:fill-amber-500/75"
                                    trimClass="stroke-amber-300"
                                    flagClass="fill-rose-600/90"
                                    delayOffset={0}
                                />
                            </div>
                            <div className="absolute bottom-2 left-0 cp-boat-2 opacity-85">
                                <CourseRacingBoatSVG
                                    hullClass="fill-rose-800/75 dark:fill-rose-500/75"
                                    trimClass="stroke-amber-400"
                                    flagClass="fill-sky-500/90"
                                    delayOffset={0.25}
                                />
                            </div>

                            <div className="absolute bottom-0 left-0 w-[200%] h-6 flex cp-wave opacity-30 dark:opacity-20">
                                <svg className="w-1/2 h-full text-sky-400" viewBox="0 0 1200 40" preserveAspectRatio="none">
                                    <path d="M0,20 Q150,4 300,20 T600,20 T900,20 T1200,20 L1200,40 L0,40 Z" fill="currentColor" />
                                </svg>
                                <svg className="w-1/2 h-full text-sky-400" viewBox="0 0 1200 40" preserveAspectRatio="none">
                                    <path d="M0,20 Q150,4 300,20 T600,20 T900,20 T1200,20 L1200,40 L0,40 Z" fill="currentColor" />
                                </svg>
                            </div>
                        </>
                    )}

                    {isKhmerNewYear && (
                        <>
                            {[
                                { top: '22%', left: '8%' },
                                { top: '36%', right: '8%' },
                                { bottom: '20%', left: '10%' },
                                { bottom: '24%', right: '10%' },
                            ].map((pos, idx) => (
                                <svg key={idx} style={pos} className="absolute w-11 h-11 cp-petal opacity-75" viewBox="0 0 64 64" fill="none">
                                    {[0, 60, 120, 180, 240, 300].map((deg) => (
                                        <ellipse
                                            key={deg}
                                            cx="32"
                                            cy="17"
                                            rx="6"
                                            ry="12"
                                            transform={`rotate(${deg} 32 32)`}
                                            className="fill-amber-200/80 dark:fill-amber-300/60 stroke-amber-500/50"
                                            strokeWidth="1.2"
                                        />
                                    ))}
                                    <circle cx="32" cy="32" r="6" className="fill-amber-400" />
                                </svg>
                            ))}
                        </>
                    )}

                    {isYearEnd && (
                        <>
                            {[
                                { left: '10%', delay: '0s' },
                                { left: '25%', delay: '2s' },
                                { left: '42%', delay: '4s' },
                                { left: '60%', delay: '1.2s' },
                                { left: '76%', delay: '3.2s' },
                                { left: '90%', delay: '5s' },
                            ].map((flake, idx) => (
                                <span
                                    key={idx}
                                    style={{ left: flake.left, animationDelay: flake.delay }}
                                    className="absolute top-14 cp-snow text-sm text-sky-400/65 dark:text-sky-300/55"
                                >
                                    ❄
                                </span>
                            ))}
                        </>
                    )}

                    {isPchumBen && (
                        <>
                            <div className="absolute bottom-20 left-[10%] cp-lantern">
                                <svg className="w-8 h-10 text-amber-500/70" viewBox="0 0 32 36" fill="currentColor">
                                    <path d="M16 4 C22 10, 26 18, 16 28 C6 18, 10 10, 16 4 Z" />
                                    <rect x="11" y="29" width="10" height="2.5" rx="1" fill="#b45309" />
                                </svg>
                            </div>
                            <div className="absolute bottom-24 right-[10%] cp-lantern" style={{ animationDelay: '4s' }}>
                                <svg className="w-8 h-10 text-amber-400/70" viewBox="0 0 32 36" fill="currentColor">
                                    <path d="M16 4 C22 10, 26 18, 16 28 C6 18, 10 10, 16 4 Z" />
                                    <rect x="11" y="29" width="10" height="2.5" rx="1" fill="#b45309" />
                                </svg>
                            </div>
                        </>
                    )}
                </div>
            )}

            {/* Container ធំ */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
                
                {/* ✅ Banner ថ្មីស្អាតជាងមុន (មាន Gradient និងពន្លឺស្រអាប់) */}
                <div className={`relative overflow-hidden bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 dark:from-primary-900 dark:via-gray-900 dark:to-gray-950 rounded-[2.5rem] py-16 mb-12 shadow-2xl shadow-primary-900/20 text-center ${
                    !isNormal ? 'ring-2 ring-amber-400/40' : ''
                }`}>
                    
                    {/* រូបរាងស្រអាប់ៗ តុបតែងខាងក្រោយ (Decorative Blobs) */}
                    <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full mix-blend-overlay filter blur-3xl opacity-30"></div>
                    <div className="absolute bottom-0 right-0 w-80 h-80 bg-primary-400/20 rounded-full mix-blend-overlay filter blur-3xl opacity-40"></div>
                    
                    <div className="relative z-10 px-4">
                        <div className="flex flex-wrap items-center justify-center gap-2 mb-5">
                            {/* បន្ថែម Badge តូចមួយនៅខាងលើ */}
                            <span className="inline-block py-1.5 px-4 rounded-full bg-white/10 text-white text-sm font-bold backdrop-blur-md border border-white/20 shadow-sm">
                                {language === 'EN' ? 'Course Library' : 'បណ្ណាល័យវគ្គសិក្សា'}
                            </span>

                            {!isNormal && (
                                <span className="inline-flex items-center gap-1.5 py-1.5 px-4 rounded-full bg-amber-400/20 text-amber-100 text-sm font-bold backdrop-blur-md border border-amber-300/35 shadow-sm">
                                    <span>{festMeta.emoji}</span>
                                    <span>{language === 'EN' ? festMeta.badgeEN : festMeta.badgeKH}</span>
                                </span>
                            )}
                        </div>
                        
                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-4 drop-shadow-md">
                            {language === 'EN' ? "All Video Courses" : "វគ្គសិក្សាវីដេអូទាំងអស់"}
                        </h1>
                        
                        <p className="text-primary-100 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed drop-shadow-sm">
                            {language === 'EN' 
                                ? "Browse our complete library of video courses and start learning today." 
                                : "រកមើលបណ្ណាល័យវគ្គសិក្សាវីដេអូពេញលេញរបស់យើង ហើយចាប់ផ្តើមសិក្សាថ្ងៃនេះ។"}
                        </p>
                    </div>
                </div>

                {/* ✅ ចំណងជើងរង និងចំនួនវគ្គសិក្សា */}
                <div className="flex flex-col sm:flex-row items-center justify-between mb-8 px-2">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 sm:mb-0">
                        {language === 'EN' ? "Explore Courses" : "ស្វែងរកវគ្គសិក្សា"}
                    </h2>
                    <span className="bg-primary-50 dark:bg-gray-800 text-primary-600 dark:text-primary-400 text-sm font-semibold px-4 py-1.5 rounded-full border border-primary-100 dark:border-gray-700">
                        {lessonList.length} {language === 'EN' ? 'Courses available' : 'វគ្គសិក្សាមាន'}
                    </span>
                </div>

                {/* ✅ Grid បង្ហាញកាតមេរៀន (បន្ថែម Animation) */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
                    {lessonList.map((item) => (
                        <CourseCard 
                            key={item.id} 
                            item={item} 
                            language={language} 
                        />
                    ))}
                </div>

            </div>
        </div>
    );
};

export default CoursesPage;