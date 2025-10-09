import React, { useState } from 'react';
import { EXTRA_VIDEOS } from '../constants';

const VideoModal: React.FC<{ videoId: string; onClose: () => void }> = ({ videoId, onClose }) => {
    return (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4" onClick={onClose}>
            {/* TV Frame */}
            <div 
                className="relative w-full max-w-5xl bg-gray-600 p-4 md:p-6 border-8 border-gray-800 rounded-2xl shadow-2xl" 
                onClick={(e) => e.stopPropagation()}
            >
                {/* Antennas */}
                <div className="absolute -top-8 left-[48%] w-2 h-10 bg-gray-400 transform -rotate-45 rounded-full border-2 border-gray-500"></div>
                <div className="absolute -top-8 left-[52%] w-2 h-10 bg-gray-400 transform rotate-45 rounded-full border-2 border-gray-500"></div>

                {/* Screen with iframe */}
                <div className="relative bg-black aspect-video rounded-md overflow-hidden border-4 border-gray-900 shadow-inner">
                    <iframe
                        width="100%"
                        height="100%"
                        src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
                        title="Lecteur vidéo YouTube"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="absolute inset-0"
                    ></iframe>
                </div>

                {/* Knobs */}
                <div className="absolute top-1/2 -right-12 -translate-y-1/2 hidden md:flex flex-col space-y-6">
                    <div className="w-10 h-10 bg-gray-400 rounded-full border-4 border-gray-500 shadow-md"></div>
                    <div className="w-10 h-10 bg-gray-400 rounded-full border-4 border-gray-500 shadow-md"></div>
                </div>

                 {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute -top-5 -right-5 text-white bg-red-600 hover:bg-red-700 rounded-full h-12 w-12 flex items-center justify-center text-3xl font-bold z-20 border-4 border-white"
                    aria-label="Fermer la vidéo"
                >
                    &times;
                </button>
            </div>
        </div>
    );
};


const Chapter6: React.FC = () => {
    const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);

    return (
        <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 text-center">Chapitre 6: Pour Aller Plus Loin !</h1>
            <p className="text-lg text-gray-600 mb-10 text-center max-w-3xl mx-auto">
                L'aventure ne s'arrête pas là ! Voici quelques vidéos super intéressantes pour continuer à explorer le monde incroyable d'Internet. Clique sur une télé pour la regarder.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
                {EXTRA_VIDEOS.map((video) => (
                    <div 
                        key={video.id} 
                        className="cursor-pointer group"
                        onClick={() => setPlayingVideoId(video.id)}
                    >
                        {/* TV Body */}
                        <div className="relative bg-gray-600 p-4 border-4 border-gray-800 rounded-xl shadow-lg transition-transform duration-300 group-hover:scale-105 group-hover:-translate-y-1">
                            {/* Antennas */}
                            <div className="absolute -top-5 left-[48%] w-1 h-5 bg-gray-400 transform -rotate-45 rounded-full"></div>
                            <div className="absolute -top-5 left-[52%] w-1 h-5 bg-gray-400 transform rotate-45 rounded-full"></div>

                            {/* Screen */}
                            <div className="relative bg-black aspect-video rounded-md overflow-hidden border-2 border-gray-900 shadow-inner">
                                <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent flex items-center justify-center">
                                    <div className="w-16 h-16 bg-black/40 rounded-full flex items-center justify-center transition-all duration-300 group-hover:bg-red-600/80">
                                        <svg className="w-10 h-10 text-white ml-1" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M8 5v14l11-7z" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                            
                            {/* Knobs */}
                             <div className="absolute top-1/2 -right-6 -translate-y-1/2 hidden sm:flex flex-col space-y-4">
                                <div className="w-6 h-6 bg-gray-400 rounded-full border-2 border-gray-500 shadow-md"></div>
                                <div className="w-6 h-6 bg-gray-400 rounded-full border-2 border-gray-500 shadow-md"></div>
                            </div>
                        </div>

                        {/* Title and Description */}
                        <div className="p-4 text-center">
                            <h2 className="text-xl font-bold text-gray-800 mb-2 transition-colors duration-300 group-hover:text-blue-600">{video.title}</h2>
                            <p className="text-gray-600 text-sm">{video.description}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-16 pt-8 border-t-4 border-dashed border-indigo-300">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 text-center">Pour les Super Curieux...</h2>
                <div className="relative">
                    <div className="bg-indigo-100/70 p-6 rounded-lg shadow-md flex flex-col md:flex-row items-center gap-6 border-2 border-indigo-200">
                        <div className="flex-shrink-0">
                            <img 
                                src="https://www.vinzetlou.net/medias/beta.png" 
                                alt="Logo Vin'z et Lou" 
                                className="h-24 md:h-28 object-contain"
                            />
                        </div>
                        <div className="text-center md:text-left">
                            <h3 className="text-xl font-bold text-indigo-800 mb-2">Découvre les aventures de Vin'z et Lou !</h3>
                            <p className="text-gray-700 mb-4">
                                Ce site super chouette est plein de dessins animés et de jeux pour continuer à apprendre sur Internet, comment être prudent et plein d'autres choses !
                            </p>
                            <a 
                                href="https://www.vinzetlou.net/fr/ressources/filter/theme/internet/5" 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="inline-block bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-2 px-6 rounded-full text-lg transition-transform duration-200 hover:scale-105"
                            >
                                Visiter le site
                            </a>
                        </div>
                    </div>
                     <img 
                        src="https://i.imgur.com/rfpxDAx.png" 
                        alt="Léo et Pixel"
                        className="absolute h-36 hidden md:block pointer-events-none" 
                        style={{ bottom: 'calc(100% - 10px)', right: '216px' }}
                    />
                </div>
            </div>

            {playingVideoId && <VideoModal videoId={playingVideoId} onClose={() => setPlayingVideoId(null)} />}
        </div>
    );
};

export default Chapter6;