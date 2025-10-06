
import React from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import Chapter1 from './pages/Chapter1';
import Chapter2 from './pages/Chapter2';
import Chapter3 from './pages/Chapter3';
import Chapter4 from './pages/Chapter4';
import Chapter5 from './pages/Chapter5';
import Chapter6 from './pages/Chapter6';
import { PAGES } from './constants';

const AppContent: React.FC = () => {
    const location = useLocation();
    const currentPage = PAGES.find(p => p.path === location.pathname) || PAGES[0];
    const isChapter6 = location.pathname === '/chapitre6';

    return (
        <div className="min-h-screen flex flex-col font-sans">
            <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg">
                <header className="py-4 px-6">
                    <div className="max-w-5xl mx-auto flex items-center justify-center space-x-4">
                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 flex-shrink-0">
                            <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="1.5"/>
                            <path d="M2.5 9H21.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                            <path d="M2.5 15H21.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                            <path d="M12 2C14.5013 4.50732 15.9032 8.00361 16 12C15.9032 15.9964 14.5013 19.4927 12 22C9.49871 19.4927 8.09677 15.9964 8 12C8.09677 8.00361 9.49871 4.50732 12 2Z" stroke="currentColor" strokeWidth="1.5"/>
                        </svg>
                        <h1 className="text-2xl sm:text-3xl text-center md:text-4xl font-bold tracking-tight">
                            L'Aventure Internet de Léo
                        </h1>
                    </div>
                </header>
                <Header />
            </div>
            <main className={`flex-grow p-4 md:p-8 -mt-0.5 ${currentPage.color} transition-colors duration-300`}>
                <div className={`mx-auto bg-white/70 p-4 sm:p-6 rounded-lg shadow-lg ${isChapter6 ? 'max-w-6xl' : 'max-w-5xl'}`}>
                     <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/chapitre1" element={<Chapter1 />} />
                        <Route path="/chapitre2" element={<Chapter2 />} />
                        <Route path="/chapitre3" element={<Chapter3 />} />
                        <Route path="/chapitre4" element={<Chapter4 />} />
                        <Route path="/chapitre5" element={<Chapter5 />} />
                        <Route path="/chapitre6" element={<Chapter6 />} />
                    </Routes>
                </div>
            </main>
        </div>
    );
}

const App: React.FC = () => {
    return (
        <HashRouter>
            <AppContent />
        </HashRouter>
    );
};

export default App;
