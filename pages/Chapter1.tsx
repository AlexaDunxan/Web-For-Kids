
import React, { useState } from 'react';
import { TIMELINE_DATA } from '../constants';
import { TimelineEvent } from '../types';

const InfoCard: React.FC<{ event: TimelineEvent; onClose: () => void }> = ({ event, onClose }) => {
    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4 md:p-8 transition-opacity duration-300">
            <div className={`relative rounded-2xl shadow-2xl w-full max-w-5xl p-6 md:p-12 transform transition-all duration-300 scale-95 animate-scale-in ${event.color}`}>
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-600 hover:text-gray-900 text-4xl font-bold z-10"
                    aria-label="Fermer"
                >
                    &times;
                </button>
                <div className="flex flex-col md:flex-row gap-8 items-center">
                    <div className="w-full md:w-1/2 flex items-center justify-center p-4 bg-white/30 rounded-xl">
                        <img src={event.illustrationUrl} alt={event.title} className="max-h-72 md:max-h-96 object-contain" />
                    </div>
                    <div className="w-full md:w-1/2 text-center md:text-left">
                        <span className={`inline-block px-4 py-1 text-gray-800 bg-white/50 text-lg font-bold rounded-full mb-4`}>
                            Année {event.year}
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3">{event.title}</h2>
                        <p className="text-gray-700 text-lg">{event.description}</p>
                    </div>
                </div>
            </div>
             <style>{`
                @keyframes scale-in {
                    from { transform: scale(0.9); opacity: 0; }
                    to { transform: scale(1); opacity: 1; }
                }
                .animate-scale-in { animation: scale-in 0.3s ease-out forwards; }
            `}</style>
        </div>
    );
};

const Chapter1: React.FC = () => {
    const [selectedEvent, setSelectedEvent] = useState<TimelineEvent | null>(null);

    return (
        <div className="w-full flex flex-col items-center py-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 text-center">Chapitre 1: Léo Remonte le Temps !</h1>
            <p className="text-lg text-gray-600 mb-16 text-center max-w-2xl">
                Suis Léo dans sa machine à remonter le temps pour découvrir les moments secrets qui ont donné naissance à l'Internet que nous connaissons.
                Clique sur une date pour faire un saut dans le passé !
            </p>

            <div className="w-full relative px-4">
                {/* Vertical line for mobile */}
                <div className="absolute top-0 left-1/2 w-1 h-full bg-gray-400 -translate-x-1/2 z-0 md:hidden"></div>
                {/* Horizontal line for desktop */}
                <div className="hidden md:block absolute top-12 left-0 w-full h-1 bg-gray-400 -translate-y-1/2 z-0"></div>
                
                <div className="relative flex flex-col md:flex-row justify-between items-center md:items-start gap-12 md:gap-0">
                    {TIMELINE_DATA.map((event, index) => (
                        <div key={index} className="flex flex-col items-center group text-center w-40 md:w-32 z-10">
                            <button
                                onClick={() => setSelectedEvent(event)}
                                className={`w-24 h-24 rounded-full border-4 border-white shadow-lg flex items-center justify-center text-gray-800 font-extrabold text-2xl z-10
                                 ${event.color} transition-transform duration-200 group-hover:scale-110 focus:outline-none focus:ring-4 focus:ring-offset-2 focus:ring-blue-400`}
                            >
                                {event.year}
                            </button>
                            <span className="mt-4 font-semibold text-gray-700">{event.title}</span>
                        </div>
                    ))}
                </div>
            </div>

            {selectedEvent && <InfoCard event={selectedEvent} onClose={() => setSelectedEvent(null)} />}
        </div>
    );
};

export default Chapter1;
