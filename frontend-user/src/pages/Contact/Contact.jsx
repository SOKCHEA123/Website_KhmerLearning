import React, { useState } from 'react';
import { khmer } from '../../Translate/khmer';
import { english } from '../../Translate/English';

const Contact = ({ language }) => {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <section id="contact" className="py-20 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="text-center space-y-4 mb-12">
                    <span className="inline-block bg-primary-100 dark:bg-primary-900/50 text-primary-600 dark:text-primary-400 text-sm font-bold px-4 py-1.5 rounded-full">
                        {language === 'EN' ? "Contact Us" : "ទំនាក់ទំនងមកយើងខ្ញុំ"}
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white">
                        {language === 'EN' ? "Get in Touch with VideoLearn" : "ទាក់ទងមកកាន់ VideoLearn"}
                    </h2>
                    <p className="text-gray-600 dark:text-gray-300 max-w-xl mx-auto text-sm sm:text-base">
                        {language === 'EN' 
                            ? "Have questions about our video courses or need technical support? Send us a message!" 
                            : "មានសំណួរទាក់ទងនឹងវគ្គសិក្សាវីដេអូ ឬត្រូវការជំនួយផ្នែកបច្ចេកទេស? សូមផ្ញើសារមកកាន់យើងខ្ញុំ!"}
                    </p>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700 p-8 sm:p-12">
                    {submitted ? (
                        <div className="text-center py-12 space-y-4">
                            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                                {language === 'EN' ? "Message Sent Successfully!" : "បានផ្ញើសារជោគជ័យ!"}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-300">
                                {language === 'EN' 
                                    ? "Thank you for reaching out. Our team will get back to you soon." 
                                    : "អរគុណសម្រាប់ការទាក់ទងមក។ ក្រុមការងារយើងនឹងឆ្លើយតបវិញឆាប់ៗនេះ។"}
                            </p>
                            <button 
                                onClick={() => setSubmitted(false)}
                                className="mt-4 px-6 py-2.5 bg-primary-600 text-white font-bold rounded-xl hover:bg-primary-700 transition-colors shadow-md shadow-primary-500/20 flex items-center justify-center gap-2 mx-auto"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                </svg>
                                {language === 'EN' ? "Send Another Message" : "ផ្ញើសារថ្មីម្តងទៀត"}
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                
                                {/* Your Name (មាន Icon មនុស្ស) */}
                                <div className="space-y-2 text-left">
                                    <label className="text-sm font-bold text-gray-700 dark:text-gray-300">
                                        {language === 'EN' ? "Your Name" : "ឈ្មោះរបស់អ្នក"}
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                            </svg>
                                        </div>
                                        <input 
                                            type="text" 
                                            required 
                                            placeholder={language === 'EN' ? "Enter your name" : "បញ្ចូលឈ្មោះរបស់អ្នក"}
                                            className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                                        />
                                    </div>
                                </div>

                                {/* Email Address (មាន Icon ស្រោមសំបុត្រ) */}
                                <div className="space-y-2 text-left">
                                    <label className="text-sm font-bold text-gray-700 dark:text-gray-300">
                                        {language === 'EN' ? "Email Address" : "សារអេឡិចត្រូនិច (Email)"}
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                            </svg>
                                        </div>
                                        <input 
                                            type="email" 
                                            required 
                                            placeholder={language === 'EN' ? "Enter your email" : "បញ្ចូលអ៊ីមែលរបស់អ្នក"}
                                            className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Message (មាន Icon សារ) */}
                            <div className="space-y-2 text-left">
                                <label className="text-sm font-bold text-gray-700 dark:text-gray-300">
                                    {language === 'EN' ? "Message" : "មាតិកាសារ"}
                                </label>
                                <div className="relative">
                                    <div className="absolute top-3 left-0 pl-3.5 flex items-start pointer-events-none text-gray-400">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                                        </svg>
                                    </div>
                                    <textarea 
                                        rows="5" 
                                        required 
                                        placeholder={language === 'EN' ? "Type your message here..." : "សរសេរសាររបស់អ្នកនៅទីនេះ..."}
                                        className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all resize-none"
                                    ></textarea>
                                </div>
                            </div>

                            {/* Send Button (មាន Icon ស្រោមសំបុត្រហោះ) */}
                            <button 
                                type="submit" 
                                className="w-full flex items-center justify-center gap-2 py-4 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl shadow-lg shadow-primary-500/30 transition-all duration-300"
                            >
                                {language === 'EN' ? "Send Message" : "ផ្ញើសារឥឡូវនេះ"}
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                                </svg>
                            </button>
                        </form>
                    )}
                </div>

            </div>
        </section>
    );
};

export default Contact;