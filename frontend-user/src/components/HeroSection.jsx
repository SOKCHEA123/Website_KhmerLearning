import React, { useState, useEffect } from 'react';
import { khmer } from '../Translate/khmer';
import { english } from '../Translate/English';

const HeroSection = ({ language }) => {
    const t = language === 'EN' ? english : khmer;

    // កូដ C++ សម្រាប់ Animation
    const fullCode = `#include <iostream>
using namespace std;

int main() {
  cout << "Hello, Video Learning!" << endl;
  return 0;
}`;

    const [typedCode, setTypedCode] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);
    const [charIndex, setCharIndex] = useState(0);

    // ចលនាសរសេរ និងលុបកូដ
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

    // ដាក់ពណ៌កូដ (Syntax Highlighting តែពណ៌ Primary និង Slate)
    const highlightCode = (code) => {
        return code.split('\n').map((line, i) => {
            let coloredLine = line
                // Keywords
                .replace(/\b(include|using|namespace|int|return|cout|endl|std)\b/g, '<span class="text-primary-400 font-semibold">$1</span>')
                // Strings
                .replace(/(".*?")/g, '<span class="text-slate-300">$1</span>')
                // Preprocessor
                .replace(/(#include)/g, '<span class="text-primary-500">$1</span>');

            return (
                <div key={i} className="flex">
                    <span className="text-slate-600 w-4 text-right mr-3 select-none text-[10px]">{i + 1}</span>
                    <span dangerouslySetInnerHTML={{ __html: coloredLine || ' ' }} />
                </div>
            );
        });
    };

    return (
        <section className="relative overflow-hidden bg-white dark:bg-slate-950 py-20 lg:py-28 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    
                    {/* ─── ផ្នែកខាងឆ្វេង (Content) ─── */}
                    <div className="space-y-8 text-center lg:text-left">
                        <span className="inline-flex items-center space-x-2 bg-primary-50 dark:bg-primary-950/30 text-primary-600 dark:text-primary-400 text-xs font-semibold px-3 py-1 rounded-full border border-primary-100 dark:border-primary-900/50">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary-600 dark:bg-primary-400 animate-pulse"></span>
                            <span>{language === 'EN' ? 'Video Learning Platform' : 'វេទិកាការសិក្សាវីដេអូ'}</span>
                        </span>
                        
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white leading-[1.15] tracking-tight">
                            {language === 'EN' ? (
                                <>Master New Skills Through <span className="text-primary">Video Lessons</span></>
                            ) : (
                                <>ស្វែងយល់ជំនាញថ្មីៗតាមរយៈ <span className="text-primary">វីដេអូមេរៀន</span></>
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
                                className="group inline-flex items-center justify-center bg-primary-600 hover:bg-primary-700 text-white font-bold px-8 py-3.5 rounded-xl shadow-sm transition-all duration-300 text-sm"
                            >
                                {t.startBtn}
                                <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
                            </a>
                            <a 
                                href="#about" 
                                className="inline-flex items-center justify-center bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold px-8 py-3.5 rounded-xl transition-all duration-300 text-sm border border-slate-200 dark:border-slate-700"
                            >
                                {t.exploreBtn}
                            </a>
                        </div>
                    </div>

                    {/* ─── ផ្នែកខាងស្តាំ (iPhone 15 Pro Max Mockup + Code Animation) ─── */}
                    <div className="flex justify-center lg:justify-end">
                        {/* ស៊ុមទូរស័ព្ទ */}
                        <div className="relative w-[300px] h-[620px] bg-gradient-to-b from-gray-300 via-gray-400 to-gray-300 dark:from-gray-700 dark:via-gray-800 dark:to-gray-700 rounded-[3.5rem] p-[3px] shadow-[0_20px_50px_rgba(0,0,0,0.3)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
                            
                            {/* Glow ស្រាលៗពីក្រោយ */}
                            <div className="absolute -inset-4 bg-primary/10 blur-2xl rounded-[4rem] -z-10"></div>

                            {/* ប៊ូតុងចំហៀង (Action Button, Volume, Power) */}
                            <div className="absolute top-[140px] -left-[3px] w-[4px] h-8 bg-gray-400 dark:bg-gray-600 rounded-l-md"></div>
                            <div className="absolute top-[190px] -left-[3px] w-[4px] h-14 bg-gray-400 dark:bg-gray-600 rounded-l-md"></div>
                            <div className="absolute top-[260px] -left-[3px] w-[4px] h-14 bg-gray-400 dark:bg-gray-600 rounded-l-md"></div>
                            <div className="absolute top-[210px] -right-[3px] w-[4px] h-20 bg-gray-400 dark:bg-gray-600 rounded-r-md"></div>

                            {/* អេក្រង់ខាងក្នុង */}
                            <div className="relative w-full h-full bg-black rounded-[3.3rem] overflow-hidden border border-gray-500/30 dark:border-gray-600/30 flex flex-col">
                                
                                {/* Dynamic Island */}
                                <div className="absolute top-3 left-1/2 -translate-x-1/2 w-28 h-7 bg-black rounded-full z-50 flex items-center justify-end px-2.5 shadow-md">
                                    <div className="w-2.5 h-2.5 bg-gray-900 rounded-full border border-gray-800"></div>
                                </div>

                                {/* ផ្ទៃខាងក្នុង App (Dark IDE Theme) */}
                                <div className="absolute inset-0 bg-[#0d1117]"></div>

                                {/* Status Bar (iOS Style) */}
                                <div className="relative z-10 flex justify-between items-center px-6 pt-4 pb-2 text-[12px] font-semibold text-slate-300">
                                    <span>9:41</span>
                                    <div className="flex items-center gap-1.5">
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M2 22h20V2z"/></svg>
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10zm0-2c-4.418 0-8-3.582-8-8s3.582-8 8-8 8 3.582 8 8-3.582 8-8 8zM12 4c-4.418 0-8 3.582-8 8s3.582 8 8 8 8-3.582 8-8-3.582-8-8-8z"/></svg>
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17 4h-3V2h-4v2H7v18h10V4zm-2 16H9V6h6v14z"/></svg>
                                    </div>
                                </div>

                                {/* ផ្នែកកូដ (Code Editor) */}
                                <div className="flex-1 px-4 pt-2 pb-2 flex flex-col relative z-10">
                                    
                                    {/* Editor Header */}
                                    <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800/80">
                                        <div className="flex items-center gap-1.5">
                                            <div className="w-2.5 h-2.5 rounded-full bg-red-500/80"></div>
                                            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></div>
                                            <div className="w-2.5 h-2.5 rounded-full bg-green-500/80"></div>
                                        </div>
                                        <span className="text-[10px] font-mono text-slate-400 bg-slate-900/80 px-2 py-0.5 rounded-md border border-slate-800">
                                            main.cpp
                                        </span>
                                    </div>

                                    {/* Typing Area */}
                                    <div className="flex-1 font-mono text-[11px] leading-relaxed text-slate-300 relative overflow-hidden">
                                        {highlightCode(typedCode)}
                                        {/* Blinking Cursor */}
                                        <span className="inline-block w-1.5 h-3.5 bg-primary-500 animate-pulse ml-0.5 align-middle"></span>
                                    </div>

                                    {/* Terminal Output */}
                                    <div className="mt-2 bg-black/40 rounded-lg p-3 border border-slate-800/80">
                                        <div className="text-[10px] text-slate-500 mb-1.5 flex items-center gap-1.5">
                                            <span className="relative flex h-1.5 w-1.5">
                                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                                            </span>
                                            Terminal
                                        </div>
                                        <div className="text-emerald-400 font-mono text-[10px]">
                                            <span className="text-slate-500 mr-1">$</span>./main
                                            <br/>
                                            <span className="text-emerald-300">Hello, Video Learning!</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Bottom Navigation (iOS Style) */}
                                <div className="relative z-10 bg-black/60 backdrop-blur-lg border-t border-white/10 px-8 py-4 flex justify-between items-center mt-auto">
                                    <div className="flex flex-col items-center text-primary-500 gap-1 cursor-pointer">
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