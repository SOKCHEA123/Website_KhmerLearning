import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const FESTIVAL_WATCH_META = {
    normal: {
        emoji: '✨',
        labelKH: 'ធម្មតា',
        labelEN: 'Normal',
    },
    'water-festival': {
        emoji: '🚣‍♂️',
        labelKH: 'បុណ្យអុំទូក បណ្តែតប្រទីប',
        labelEN: 'Water Festival',
    },
    'khmer-new-year': {
        emoji: '🌸',
        labelKH: 'បុណ្យចូលឆ្នាំខ្មែរ',
        labelEN: 'Khmer New Year',
    },
    'year-end': {
        emoji: '❄️',
        labelKH: 'ចុងឆ្នាំ / បុណ្យណូអែល',
        labelEN: 'Year-End / Festive',
    },
    'pchum-ben': {
        emoji: '🪷',
        labelKH: 'បុណ្យភ្ជុំបិណ្ឌ',
        labelEN: 'Pchum Ben',
    },
};

const WatchLesson = ({ language = 'KH', darkMode = false, festivalTheme }) => {
    const { id } = useParams();

    // ភ្ជាប់ជាមួយ Option បុណ្យពី Header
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
    const festMeta = FESTIVAL_WATCH_META[activeFestival] || FESTIVAL_WATCH_META.normal;

    // មុខងារទាញយក Thumbnail ពី YouTube Embed URL
    const getYouTubeThumbnail = (url) => {
        const match = url.match(/\/embed\/([a-zA-Z0-9_-]+)/);
        const videoId = match ? match[1] : null;
        return videoId ? `https://img.youtube.com/vi/${videoId}/mqdefault.jpg` : '';
    };

    // ទិន្នន័យបទចម្រៀងខ្មែរ
    const lessonData = {
        1: {
            titleKH: "បទចម្រៀងពេញនិយម (Khmer Top Hits)",
            titleEN: "Popular Khmer Hits",
            descKH: "បណ្ដុំបទចម្រៀងខ្មែរដែលពេញនិយមខ្លាំង ជាមួយនឹងគុណភាពសំឡេង និងរូបភាពច្បាស់ត្រជាក់ភ្នែក។",
            descEN: "A collection of top trending Cambodian songs and official music videos.",
            categoryKH: "ចម្រៀងពេញនិយម",
            categoryEN: "Top Hits",
            currentEmbed: "https://www.youtube.com/embed/rvje5oblrLw",
            playlist: [
                { id: 101, title: "Time To Rise - VannDa ft. Master Kong Nay", duration: "05:40", url: "https://www.youtube.com/embed/rvje5oblrLw" },
                { id: 102, title: "សង្រ្កាន្តស្គាល់ស្នេហ៍ - VannDa", duration: "04:53", url: "https://www.youtube.com/embed/Cpo3DmbdCxs" },
                { id: 103, title: "MOONLIGHT - GMENGZ ft JADY", duration: "03:28", url: "https://www.youtube.com/embed/yMINha31-uw" },
                { id: 104, title: "ភ្ជាប់និស្ស័យ (NISAI) - OLICA ft. KZ", duration: "04:26", url: "https://www.youtube.com/embed/Mn_qLC7_ueA" }
            ]
        },
        2: {
            titleKH: "បទមនោសញ្ចេតនា និងស្នេហា",
            titleEN: "Romantic & Melodic Khmer Songs",
            descKH: "បទចម្រៀងបែបមនោសញ្ចេតនា ផ្អែមល្ហែម និងចាក់ដោតអារម្មណ៍។",
            descEN: "Emotional, heart-touching and romantic Cambodian hit songs.",
            categoryKH: "មនោសញ្ចេតនា",
            categoryEN: "Romantic",
            currentEmbed: "https://www.youtube.com/embed/eD5ksjR-NPk",
            playlist: [
                { id: 201, title: "គេជាអ្នកណា - នាង ដាវីន (RHM)", duration: "04:35", url: "https://www.youtube.com/embed/eD5ksjR-NPk" },
                { id: 202, title: "ជួបជុំ (BACK HOME) - VannDa", duration: "04:10", url: "https://www.youtube.com/embed/dryShmzXrgo" },
                { id: 203, title: "BLUE STORY - VannDa", duration: "04:05", url: "https://www.youtube.com/embed/0jSgcE-sxeo" }
            ]
        }
    };

    const currentLesson = lessonData[id] || lessonData[1];
    const [activeVideo, setActiveVideo] = useState(currentLesson.playlist[0]?.url || currentLesson.currentEmbed);

    useEffect(() => {
        setActiveVideo(currentLesson.playlist[0]?.url || currentLesson.currentEmbed);
    }, [id]);

    const activeItem = currentLesson.playlist.find(item => item.url === activeVideo) || currentLesson.playlist[0];

    const KhmerCornerKbach = ({ className = '' }) => (
        <svg className={`w-20 h-20 text-amber-500/30 dark:text-amber-400/25 pointer-events-none ${className}`} viewBox="0 0 100 100" fill="none">
            <path
                d="M4 4 H75 C55 4, 48 16, 48 28 C48 16, 36 12, 26 22 C18 30, 22 44, 34 44 C22 44, 16 54, 24 64 C14 58, 4 64, 4 78 Z"
                fill="currentColor"
            />
            <circle cx="28" cy="28" r="3" fill="currentColor" />
        </svg>
    );

    const WatchRacingBoatSVG = ({ hullClass, trimClass, flagClass, delayOffset = 0 }) => {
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
                        <g className="wl-oar" style={{ animationDelay: `${idx * 0.07 + delayOffset}s` }}>
                            <path d={`M${x - 4} 40 L${x - 11} 60`} className="stroke-amber-500" strokeWidth="2" strokeLinecap="round" />
                        </g>
                    </g>
                ))}
                <path d="M242 28 L242 10 L258 15 L242 20" className={flagClass} />
            </svg>
        );
    };

    const pageBgClass = isNormal
        ? darkMode
            ? 'bg-slate-950 text-slate-100'
            : 'bg-slate-50 text-slate-800'
        : isYearEnd
        ? darkMode
            ? 'bg-slate-950 text-slate-100'
            : 'bg-sky-50/40 text-slate-800'
        : darkMode
        ? 'bg-slate-950 text-slate-100'
        : 'bg-[#fffdf9] text-slate-800';

    return (
        <div
            style={!isNormal ? { fontFamily: "'Kantumruy Pro', 'Battambang', 'Times New Roman', serif" } : undefined}
            className={`relative overflow-hidden min-h-screen py-8 px-4 sm:px-6 lg:px-10 transition-colors duration-300 selection:bg-primary selection:text-white dark:bg-slate-950 dark:text-slate-100 ${pageBgClass}`}
        >
            <style>{`
                @keyframes wlBoatMove1 {
                    0% { transform: translateX(-280px) translateY(0px); }
                    50% { transform: translateX(52vw) translateY(-2.5px); }
                    100% { transform: translateX(118vw) translateY(0px); }
                }
                @keyframes wlBoatMove2 {
                    0% { transform: translateX(-320px) translateY(0px); }
                    50% { transform: translateX(50vw) translateY(1.5px); }
                    100% { transform: translateX(118vw) translateY(0px); }
                }
                @keyframes wlOarSwing {
                    0%, 100% { transform: rotate(-15deg); }
                    50% { transform: rotate(22deg); }
                }
                @keyframes wlWaveFlow {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                @keyframes wlSnowFall {
                    0% { transform: translateY(-30px) translateX(0px); opacity: 0; }
                    20% { opacity: 0.8; }
                    80% { opacity: 0.75; }
                    100% { transform: translateY(720px) translateX(14px); opacity: 0; }
                }
                @keyframes wlPetalSpin {
                    0%, 100% { transform: translateY(0px) rotate(-5deg); }
                    50% { transform: translateY(-7px) rotate(6deg); }
                }
                @keyframes wlLanternUp {
                    0% { transform: translateY(40px) scale(0.85); opacity: 0; }
                    20% { opacity: 0.8; }
                    80% { opacity: 0.7; }
                    100% { transform: translateY(-320px) scale(1.05); opacity: 0; }
                }
                .wl-boat-1 { animation: wlBoatMove1 16s linear infinite; }
                .wl-boat-2 { animation: wlBoatMove2 18.5s linear infinite 1.2s; }
                .wl-oar {
                    transform-box: fill-box;
                    transform-origin: 70% 10%;
                    animation: wlOarSwing 0.65s ease-in-out infinite;
                }
                .wl-wave { animation: wlWaveFlow 13s linear infinite; }
                .wl-snow { animation: wlSnowFall 8.5s linear infinite; }
                .wl-petal { animation: wlPetalSpin 4s ease-in-out infinite; }
                .wl-lantern { animation: wlLanternUp 12s ease-in-out infinite; }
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
                            {/* ព្រះចន្ទពេញបូណ៌មី */}
                            <div className="absolute top-20 right-[10%] w-20 h-20 rounded-full bg-amber-200/35 dark:bg-amber-300/20 blur-xs" />

                            {/* គោមបណ្តែត */}
                            <div className="absolute bottom-24 left-[12%] wl-lantern">
                                <svg className="w-7 h-9 text-amber-500/70" viewBox="0 0 32 36" fill="currentColor">
                                    <path d="M16 4 C22 10, 26 18, 16 28 C6 18, 10 10, 16 4 Z" />
                                    <rect x="11" y="29" width="10" height="2.5" rx="1" fill="#b45309" />
                                </svg>
                            </div>

                            {/* ទូកង ២ គ្រឿងប្រណាំងគ្នានៅខាងក្រោម */}
                            <div className="absolute bottom-8 left-0 wl-boat-1 opacity-80">
                                <WatchRacingBoatSVG
                                    hullClass="fill-amber-700/75 dark:fill-amber-500/75"
                                    trimClass="stroke-amber-300"
                                    flagClass="fill-rose-600/90"
                                    delayOffset={0}
                                />
                            </div>
                            <div className="absolute bottom-2 left-0 wl-boat-2 opacity-85">
                                <WatchRacingBoatSVG
                                    hullClass="fill-rose-800/75 dark:fill-rose-500/75"
                                    trimClass="stroke-amber-400"
                                    flagClass="fill-sky-500/90"
                                    delayOffset={0.25}
                                />
                            </div>

                            {/* រលកទឹក */}
                            <div className="absolute bottom-0 left-0 w-[200%] h-6 flex wl-wave opacity-30 dark:opacity-20">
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
                                <svg key={idx} style={pos} className="absolute w-11 h-11 wl-petal opacity-75" viewBox="0 0 64 64" fill="none">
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
                                    className="absolute top-14 wl-snow text-sm text-sky-400/65 dark:text-sky-300/55"
                                >
                                    ❄
                                </span>
                            ))}
                        </>
                    )}

                    {isPchumBen && (
                        <>
                            <div className="absolute bottom-20 left-[10%] wl-lantern">
                                <svg className="w-8 h-10 text-amber-500/70" viewBox="0 0 32 36" fill="currentColor">
                                    <path d="M16 4 C22 10, 26 18, 16 28 C6 18, 10 10, 16 4 Z" />
                                    <rect x="11" y="29" width="10" height="2.5" rx="1" fill="#b45309" />
                                </svg>
                            </div>
                            <div className="absolute bottom-24 right-[10%] wl-lantern" style={{ animationDelay: '4s' }}>
                                <svg className="w-8 h-10 text-amber-400/70" viewBox="0 0 32 36" fill="currentColor">
                                    <path d="M16 4 C22 10, 26 18, 16 28 C6 18, 10 10, 16 4 Z" />
                                    <rect x="11" y="29" width="10" height="2.5" rx="1" fill="#b45309" />
                                </svg>
                            </div>
                        </>
                    )}
                </div>
            )}

            <div className="relative z-10 max-w-7xl mx-auto space-y-6">
                
                {/* Top Navigation & Info */}
                <div className="flex items-center justify-between">
                    <Link 
                        to="/" 
                        className={`group inline-flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-xl transition-all shadow-xs border hover:border-primary dark:bg-slate-800/80 dark:border-slate-700 dark:text-slate-300 dark:hover:text-primary ${
                            darkMode 
                                ? 'bg-slate-800/80 border-slate-700 text-slate-300 hover:text-primary' 
                                : 'bg-white border-slate-200 text-slate-600 hover:text-primary hover:bg-slate-50'
                        }`}
                    >
                        <svg className="w-4 h-4 transition-transform group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        <span>{language === 'EN' ? "Back to Playlist" : "ត្រឡប់ទៅបញ្ជីចម្រៀង"}</span>
                    </Link>

                    <div className="flex items-center gap-2.5 text-xs text-slate-500 dark:text-slate-400 font-medium">
                        {!isNormal && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 font-semibold border border-amber-500/30">
                                <span>{festMeta.emoji}</span>
                                <span>{language === 'EN' ? festMeta.labelEN : festMeta.labelKH}</span>
                            </span>
                        )}

                        <span className="px-3 py-1 rounded-full bg-primary/10 text-primary font-semibold border border-primary/20">
                            {language === 'EN' ? currentLesson.categoryEN : currentLesson.categoryKH}
                        </span>
                        <span className="hidden sm:inline-block opacity-40">•</span>
                        <span className={`hidden sm:inline-block px-2.5 py-1 rounded-full border dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300 ${
                            darkMode ? 'bg-slate-800 border-slate-700 text-slate-300' : 'bg-white border-slate-200 text-slate-600'
                        }`}>
                            {currentLesson.playlist.length} {language === 'EN' ? "Tracks" : "បទចម្រៀង"}
                        </span>
                    </div>
                </div>

                {/* Main Content Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    
                    {/* Left: Player & Info */}
                    <div className="lg:col-span-8 space-y-5">
                        
                        <div className={`relative pt-[56.25%] w-full rounded-2xl overflow-hidden shadow-xl bg-black border ${
                            !isNormal ? 'border-amber-500/30' : 'border-slate-200 dark:border-slate-800'
                        }`}>
                            <iframe 
                                src={`${activeVideo}?autoplay=1&rel=0`} 
                                title="Khmer Music Video Player"
                                className="absolute top-0 left-0 w-full h-full border-0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            ></iframe>
                        </div>

                        {/* Title & Description */}
                        <div className={`p-6 sm:p-7 rounded-2xl border shadow-xs space-y-4 transition-colors duration-300 dark:bg-slate-900/80 ${
                            !isNormal ? 'dark:border-amber-500/25 border-amber-500/25' : 'dark:border-slate-800'
                        } ${
                            darkMode ? 'bg-slate-900/80' : 'bg-white border-slate-200/80'
                        }`}>
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-xs font-semibold uppercase tracking-wider text-primary flex items-center gap-1.5 bg-primary/10 px-2.5 py-1 rounded-lg">
                                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                                    {language === 'EN' ? "Now Playing" : "កំពុងចាក់ផ្សាយ"}
                                </span>
                                <span className={`text-xs font-medium px-2.5 py-1 rounded-md dark:bg-slate-800 dark:text-slate-400 ${
                                    darkMode ? 'bg-slate-800 text-slate-400' : 'bg-slate-100 text-slate-500'
                                }`}>
                                    {activeItem?.duration}
                                </span>
                            </div>

                            <h1 className={`text-xl sm:text-2xl font-bold tracking-tight dark:text-white ${
                                darkMode ? 'text-white' : 'text-slate-900'
                            }`}>
                                {activeItem?.title || (language === 'EN' ? currentLesson.titleEN : currentLesson.titleKH)}
                            </h1>

                            <div className={`h-px dark:bg-slate-800 ${darkMode ? 'bg-slate-800' : 'bg-slate-100'}`}></div>

                            <div>
                                <h4 className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-1.5">
                                    {language === 'EN' ? "Description" : "ការពិពណ៌នា"}
                                </h4>
                                <p className={`text-sm leading-relaxed dark:text-slate-300 ${
                                    darkMode ? 'text-slate-300' : 'text-slate-600'
                                }`}>
                                    {language === 'EN' ? currentLesson.descEN : currentLesson.descKH}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right: Playlist Panel */}
                    <div className={`lg:col-span-4 rounded-2xl border shadow-xs overflow-hidden flex flex-col transition-colors duration-300 dark:bg-slate-900/80 ${
                        !isNormal ? 'dark:border-amber-500/25 border-amber-500/25' : 'dark:border-slate-800'
                    } ${
                        darkMode ? 'bg-slate-900/80' : 'bg-white border-slate-200/80'
                    }`}>
                        
                        <div className={`p-4 sm:p-5 border-b flex items-center justify-between dark:border-slate-800 dark:bg-slate-800/40 ${
                            darkMode ? 'border-slate-800 bg-slate-800/40' : 'border-slate-100 bg-slate-50/70'
                        }`}>
                            <div>
                                <h3 className={`font-bold text-sm tracking-wide dark:text-white ${
                                    darkMode ? 'text-white' : 'text-slate-900'
                                }`}>
                                    {language === 'EN' ? "Music Playlist" : "បញ្ជីបទចម្រៀង"}
                                </h3>
                                <p className="text-xs text-slate-400 mt-0.5">
                                    {currentLesson.playlist.length} {language === 'EN' ? "Songs" : "បទចម្រៀង"}
                                </p>
                            </div>
                            <span className={`text-xs font-medium px-2.5 py-1 rounded-lg border dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700 ${
                                darkMode ? 'bg-slate-800 text-slate-300 border-slate-700' : 'bg-white text-slate-700 border-slate-200 shadow-2xs'
                            }`}>
                                {language === 'EN' ? currentLesson.titleEN : currentLesson.titleKH}
                            </span>
                        </div>

                        <div className="p-3 space-y-2.5 max-h-[550px] overflow-y-auto">
                            {currentLesson.playlist.map((vid, index) => {
                                const isPlaying = activeVideo === vid.url;
                                const thumbnailUrl = getYouTubeThumbnail(vid.url);

                                return (
                                    <div 
                                        key={vid.id || index}
                                        onClick={() => setActiveVideo(vid.url)}
                                        className={`group relative flex items-center gap-3 p-2 rounded-xl cursor-pointer transition-all duration-200 border ${
                                            isPlaying 
                                                ? (darkMode 
                                                    ? 'bg-primary/15 border-primary text-white shadow-xs' 
                                                    : 'bg-primary/10 border-primary shadow-xs') 
                                                : (darkMode 
                                                    ? 'bg-slate-950/40 border-slate-800/80 hover:bg-slate-800/60 hover:border-slate-700 text-slate-300' 
                                                    : 'bg-white border-slate-100 hover:bg-slate-50 hover:border-slate-200 text-slate-700')
                                        }`}
                                    >
                                        <div className="relative w-28 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-slate-900">
                                            {thumbnailUrl ? (
                                                <img 
                                                    src={thumbnailUrl} 
                                                    alt={vid.title} 
                                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                                />
                                            ) : (
                                                <div className="w-full h-full bg-slate-800 flex items-center justify-center text-slate-500 text-xs">
                                                    No Image
                                                </div>
                                            )}

                                            <span className="absolute bottom-1 right-1 bg-black/80 text-[10px] font-semibold text-white px-1.5 py-0.5 rounded">
                                                {vid.duration}
                                            </span>

                                            {isPlaying && (
                                                <div className="absolute inset-0 bg-primary/30 flex items-center justify-center">
                                                    <div className="flex items-end gap-0.5 h-3.5 bg-black/50 p-1.5 rounded-full">
                                                        <span className="w-0.5 h-full bg-white animate-[bounce_0.8s_infinite_100ms]"></span>
                                                        <span className="w-0.5 h-full bg-white animate-[bounce_0.8s_infinite_300ms]"></span>
                                                        <span className="w-0.5 h-full bg-white animate-[bounce_0.8s_infinite_200ms]"></span>
                                                    </div>
                                                </div>
                                            )}
                                        </div>

                                        <div className="flex-1 min-w-0 pr-1">
                                            <span className="text-[10px] font-semibold text-slate-400 block mb-0.5">
                                                បទទី {index + 1}
                                            </span>
                                            <p className={`text-xs font-medium leading-snug line-clamp-2 transition-colors ${
                                                isPlaying 
                                                    ? 'text-primary font-bold' 
                                                    : (darkMode ? 'text-slate-200 group-hover:text-primary' : 'text-slate-800 group-hover:text-primary')
                                            }`}>
                                                {vid.title}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                </div>

            </div>
        </div>
    );
};

export default WatchLesson;