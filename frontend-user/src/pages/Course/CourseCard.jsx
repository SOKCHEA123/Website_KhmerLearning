import React from 'react';
import { Link } from 'react-router-dom';

const CourseCard = ({ item, language }) => {
    // រូបភាពគំរូប្រសិនបើគ្មានរូបភាពពី item
    const defaultThumbnail = "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800&auto=format&fit=crop";
    
    return (
        <div className="group flex flex-col bg-white dark:bg-slate-900 rounded-2xl shadow-sm hover:shadow-xl hover:shadow-primary-500/10 transition-all duration-300 border border-slate-200/80 dark:border-slate-800 overflow-hidden hover:-translate-y-1">
            
            {/* ─── ផ្នែករូបភាពវីដេអូ (Video Thumbnail) ─── */}
            <Link to={`/watch/${item.id}`} className="relative aspect-video overflow-hidden block bg-slate-100 dark:bg-slate-800">
                {/* រូបភាព Thumbnail */}
                <img 
                    src={item.thumbnail || defaultThumbnail} 
                    alt={language === 'EN' ? item.titleEN : item.titleKH}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Overlay ងងឹតបន្តិចពេល Hover */}
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300"></div>

                {/* Play Button នៅកណ្តាល */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 scale-90 group-hover:scale-100">
                    <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 shadow-xl text-white">
                        <svg className="w-6 h-6 fill-current ml-1" viewBox="0 0 24 24">
                            <path d="M8 5v14l11-7z" />
                        </svg>
                    </div>
                </div>

                {/* Badge (Category) នៅជ្រុងខាងឆ្វេង */}
                <span className="absolute top-3 left-3 bg-primary-600 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md shadow-sm">
                    {language === 'EN' ? item.badgeEN : item.badgeKH}
                </span>

                {/* រយៈពេលវីដេអូ (Duration) នៅជ្រុងខាងស្តាំ */}
                <span className="absolute bottom-3 right-3 bg-black/80 text-white text-[10px] font-bold px-2 py-1 rounded-md backdrop-blur-sm tracking-wide">
                    {item.duration || "12:45"}
                </span>
            </Link>

            {/* ─── ផ្នែកព័ត៌មានវគ្គសិក្សា (Course Info) ─── */}
            <div className="p-5 flex flex-col flex-grow">
                
                {/* ចំណងជើង */}
                <Link to={`/watch/${item.id}`}>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors leading-snug line-clamp-2">
                        {language === 'EN' ? item.titleEN : item.titleKH}
                    </h3>
                </Link>

                {/* ការពិពណ៌នាខ្លីៗ */}
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-4 line-clamp-2 flex-grow">
                    {language === 'EN' ? item.descEN : item.descKH}
                </p>

                {/* ផ្នែកខាងក្រោម (Footer) */}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between mt-auto">
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                        <svg className="w-4 h-4 text-slate-400 dark:text-slate-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                        {language === 'EN' ? item.lessonsCountEN : item.lessonsCountKH}
                    </span>
                    
                    <Link 
                        to={`/watch/${item.id}`}
                        className="text-primary-600 dark:text-primary-400 font-bold text-sm flex items-center gap-1 group-hover:gap-2 transition-all duration-300"
                    >
                        <span>{language === 'EN' ? "Watch Now" : "មើលឥឡូវនេះ"}</span>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default CourseCard;