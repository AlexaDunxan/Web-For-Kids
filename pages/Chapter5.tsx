
import React, { useState } from 'react';
import { SAFETY_GAME_ROUNDS } from '../constants';

const Chapter5: React.FC = () => {
    const [view, setView] = useState<'explanation' | 'gameStart' | 'playing' | 'result' | 'gameEnd'>('explanation');
    const [currentRound, setCurrentRound] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
    const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
    
    const roundData = SAFETY_GAME_ROUNDS[currentRound];

    const handleStartGame = () => {
        setCurrentRound(0);
        setSelectedAnswer(null);
        setIsCorrect(null);
        setView('playing');
    };
    
    const handleSelectAnswer = (choice: string) => {
        setSelectedAnswer(choice);
        const correct = choice === roundData.correctAnswer;
        setIsCorrect(correct);
        setView('result');
    };

    const handleNextRound = () => {
        setSelectedAnswer(null);
        setIsCorrect(null);
        if (currentRound < SAFETY_GAME_ROUNDS.length - 1) {
            setCurrentRound(currentRound + 1);
            setView('playing');
        } else {
            setView('gameEnd');
        }
    };
    
    if (view === 'explanation') {
        return (
            <div>
                <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 text-center">Chapitre 5: Léo, Détective du Web !</h1>
                <p className="text-lg text-gray-600 mb-10 text-center max-w-3xl mx-auto">
                    Internet est une super aire de jeux, mais comme dans la vraie vie, il y a quelques règles à connaître pour s'amuser en toute sécurité. Léo et son ami robot Pixel te montrent comment repérer les pièges !
                </p>

                <div className="relative flex flex-col md:flex-row items-center gap-8 mb-16 bg-red-50/50 p-6 pt-16 md:pt-6 rounded-lg shadow-sm border border-red-200">
                    <div className="md:w-1/3 flex-shrink-0 flex justify-center -mt-20 md:mt-0 md:-ml-24">
                        <img src="https://i.imgur.com/nk8hYra.png" alt="Phishing" className="h-64 sm:h-72 md:h-96" />
                    </div>
                    <div className="md:w-2/3 text-gray-700 text-lg space-y-3">
                        <h2 className="text-2xl font-bold text-red-800">Le Pêcheur de Mots de Passe (Phishing)</h2>
                        <p>
                            "Attention, Léo !" dit Pixel. "Parfois, des méchants déguisent des messages pour qu'ils ressemblent à ceux de tes jeux ou sites préférés. Ils te promettent des cadeaux pour te faire cliquer sur un lien et 'pêcher' tes mots de passe. C'est ce qu'on appelle le <strong>phishing</strong>."
                        </p>
                        <p className="font-bold">Règle d'or : Ne donne JAMAIS tes mots de passe et demande toujours à un adulte avant de cliquer sur un lien dans un e-mail inattendu.</p>
                    </div>
                </div>

                <div className="relative flex flex-col md:flex-row items-center gap-8 mb-16 bg-orange-50/50 p-6 pt-16 md:pt-6 rounded-lg shadow-sm border border-orange-200">
                     <div className="md:w-1/3 flex-shrink-0 flex justify-center -mt-20 md:mt-0 md:-ml-24">
                        <img src="https://i.imgur.com/Vksuh72.png" alt="Virus caché" className="h-64 sm:h-72 md:h-96" />
                    </div>
                    <div className="md:w-2/3 text-gray-700 text-lg space-y-3">
                        <h2 className="text-2xl font-bold text-orange-800">Les Gremlins de l'Ordinateur (Malware)</h2>
                         <p>
                            "Oh non, ton ordinateur est tout lent !" s'exclame Léo. Pixel explique : "Certains téléchargements gratuits sur des sites bizarres cachent des <strong>malwares</strong>. Ce sont des petits programmes malicieux qui rendent ton ordinateur malade ou volent des informations."
                        </p>
                        <p className="font-bold">Règle d'or : Télécharge des jeux et des applications uniquement depuis des magasins officiels et avec l'aide d'un parent.</p>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row items-center gap-8 mb-8 bg-yellow-50/50 p-6 rounded-lg shadow-sm border border-yellow-200">
                    <div className="md:w-1/4 flex-shrink-0 flex justify-center">
                        <img src="https://www.svgrepo.com/show/458514/secret.svg" alt="Informations personnelles" className="h-64" />
                    </div>
                    <div className="md:w-3/4 text-gray-700 text-lg space-y-3">
                        <h2 className="text-2xl font-bold text-yellow-800">Les Secrets à Bien Garder</h2>
                        <p>
                            "Sur Internet, on peut discuter avec plein de gens," dit Léo. "Oui," répond Pixel, "mais il ne faut jamais partager ses secrets ! Ton nom, ton adresse, ton école... ce sont des <strong>informations personnelles</strong>. Un détective du web ne les révèle jamais à des inconnus."
                        </p>
                        <p className="font-bold">Règle d'or : Protège ta vie privée. Ne partage jamais d'informations personnelles avec des gens que tu ne connais pas dans la vraie vie.</p>
                    </div>
                </div>
                
                <div className="text-center mt-12">
                     <button
                        onClick={() => setView('gameStart')}
                        className="bg-purple-500 hover:bg-purple-600 text-white font-bold py-3 px-8 rounded-full text-xl transition-transform duration-200 hover:scale-105"
                    >
                        Tester mes talents de détective !
                    </button>
                </div>
            </div>
        );
    }
    
    if (view === 'gameStart') {
        return (
            <div className="text-center">
                <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Jeu : Sûr ou Bizarre ?</h1>
                <img src="https://www.svgrepo.com/show/494167/detective.svg" alt="Détective" className="mx-auto h-56 mb-6" />
                <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                    Tu es maintenant un détective du web ! Analyse chaque situation et décide si elle est "Sûre" ou "Bizarre". Fais confiance à ton instinct !
                </p>
                <button
                    onClick={handleStartGame}
                    className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-8 rounded-full text-xl transition-transform duration-200 hover:scale-105"
                >
                    Commencer l'enquête !
                </button>
            </div>
        );
    }

    if (view === 'gameEnd') {
        return (
            <div className="text-center">
                <h1 className="text-3xl md:text-4xl font-bold text-green-600 mb-4">Enquête terminée !</h1>
                <img src="https://www.svgrepo.com/show/493770/winner.svg" alt="Trophée" className="mx-auto h-56 mb-6" />
                <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                    Bravo, super détective ! Tu as appris à repérer les pièges d'Internet. Continue d'être prudent et de t'amuser en toute sécurité !
                </p>
                <button
                    onClick={() => setView('explanation')}
                    className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-8 rounded-full text-xl transition-transform duration-200 hover:scale-105"
                >
                    Revoir les leçons
                </button>
            </div>
        );
    }

    if (view === 'result') {
        return (
            <div className="text-center">
                <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${isCorrect ? 'text-green-600' : 'text-red-500'}`}>
                    {isCorrect ? 'Bien vu !' : 'Attention !'}
                </h2>
                <p className="text-lg text-gray-700 mb-6 bg-yellow-100 p-4 rounded-lg max-w-3xl mx-auto">{roundData.explanation}</p>
                <button
                    onClick={handleNextRound}
                    className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-full text-xl transition-transform duration-200 hover:scale-105"
                >
                    Continuer
                </button>
            </div>
        );
    }

    if (view === 'playing' && roundData) {
        return (
            <div className="text-center">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Situation {currentRound + 1}/{SAFETY_GAME_ROUNDS.length}</h2>
                <img src={roundData.image} alt="Situation" className="mx-auto h-40 mb-4"/>
                <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto bg-gray-100 p-4 rounded-lg">{roundData.scenario}</p>
                
                <div className="flex justify-center gap-6 mb-8">
                    {roundData.choices.map((choice) => (
                        <button
                            key={choice}
                            onClick={() => handleSelectAnswer(choice)}
                            className={`w-40 sm:w-48 font-bold py-4 px-6 rounded-lg border-4 transition-transform duration-200 text-2xl hover:scale-105
                                ${choice === 'Sûr' 
                                    ? 'bg-green-200 border-green-400 hover:bg-green-300' 
                                    : 'bg-red-200 border-red-400 hover:bg-red-300'
                                }`
                            }
                        >
                            {choice}
                        </button>
                    ))}
                </div>
            </div>
        );
    }

    return null;
};

export default Chapter5;
