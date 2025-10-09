
import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { PAGES } from '../constants';

const Header: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();
    const currentPage = PAGES.find(p => p.path === location.pathname) || PAGES[0];

    useEffect(() => {
        setIsMenuOpen(false);
    }, [location]);

    return (
        <header className="relative">
            <div className="px-4 pt-4">
                {/* Desktop Navigation */}
                <nav className="hidden md:flex justify-center items-end -mb-0.5">
                    {PAGES.map((page, index) => (
                        <NavLink
                            key={page.path}
                            to={page.path}
                            end
                            className={({ isActive }) => `
                                px-4 lg:px-6 py-3 font-bold text-gray-800 text-base lg:text-lg rounded-t-lg border-2
                                transition-all duration-200 ease-in-out transform hover:-translate-y-1
                                ${page.color} ${page.borderColor}
                                ${isActive ? 'border-b-transparent' : ''}`
                            }
                            style={({ isActive }) => ({ zIndex: isActive ? 10 : PAGES.length - index })}
                        >
                            {page.title}
                        </NavLink>
                    ))}
                </nav>

                {/* Mobile Navigation Button */}
                <div className="md:hidden flex justify-end items-center -mb-0.5">
                    <div className={`${currentPage.color} ${currentPage.borderColor} rounded-t-lg border-2 border-b-transparent`}>
                        <button onClick={() => setIsMenuOpen(true)} className="p-2" aria-label="Ouvrir le menu">
                            <svg className="w-8 h-8 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
                        </button>
                    </div>
                </div>

                {/* Mobile Menu Panel */}
                <div className={`fixed inset-0 z-40 transition-opacity duration-300 ${isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={() => setIsMenuOpen(false)}>
                    <div className="bg-black bg-opacity-50 absolute inset-0"></div>
                     <div 
                        className={`fixed top-0 right-0 h-full w-64 bg-white shadow-xl z-50 p-6 transform transition-transform duration-300 ease-in-out ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
                        onClick={(e) => e.stopPropagation()}
                     >
                        <button onClick={() => setIsMenuOpen(false)} className="absolute top-4 right-4 text-gray-600" aria-label="Fermer le menu">
                             <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                        </button>
                        <nav className="mt-12 flex flex-col space-y-4">
                            {PAGES.map(page => (
                                <NavLink
                                    key={page.path}
                                    to={page.path}
                                    end
                                    className={({ isActive }) => `
                                        px-4 py-3 font-bold text-lg text-gray-800 rounded-lg transition-all duration-200
                                        ${page.color}
                                        ${isActive ? 'shadow-md' : 'hover:brightness-105'}`
                                    }
                                >
                                    {page.title}
                                </NavLink>
                            ))}
                        </nav>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
