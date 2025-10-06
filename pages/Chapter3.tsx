
import React, { useState } from 'react';
import { DOMAIN_GAME_ROUNDS } from '../constants';

type GameState = 'introduction' | 'start' | 'playing' | 'result' | 'end';

const Chapter3: React.FC = () => {
    const [gameState, setGameState] = useState<GameState>('introduction');
    const [currentRound, setCurrentRound] = useState(0);
    const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
    const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

    const roundData = DOMAIN_GAME_ROUNDS[currentRound];

    const handleStartGame = () => {
        setCurrentRound(0);
        setSelectedChoice(null);
        setIsCorrect(null);
        setGameState('playing');
    };
    
    const handleRestart = () => {
        setGameState('introduction');
    }

    const handleSelectChoice = (choice: string) => {
        setSelectedChoice(choice);
    };

    const handleCheckAnswer = () => {
        if (selectedChoice === null) return;
        const correct = selectedChoice === roundData.correctAnswer;
        setIsCorrect(correct);
        setGameState('result');
    };

    const handleNextRound = () => {
        setSelectedChoice(null);
        setIsCorrect(null);
        if (currentRound < DOMAIN_GAME_ROUNDS.length - 1) {
            setCurrentRound(currentRound + 1);
            setGameState('playing');
        } else {
            setGameState('end');
        }
    };

    if (gameState === 'introduction') {
        return (
            <div className="text-center">
                <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Chapitre 3: Les Domaines, c'est quoi ?</h1>
                <img src="https://www.svgrepo.com/show/488581/city.svg" alt="Ville et adresses" className="mx-auto h-56 mb-6" />
                <div className="text-lg text-left text-gray-700 mb-8 max-w-3xl mx-auto space-y-4 bg-yellow-100/50 p-6 rounded-lg shadow-inner">
                    <p className="text-center">
                        Imagine qu'Internet est une immense ville ! Chaque site web est une maison, une école ou un magasin dans cette ville. Pour trouver un endroit, tu as besoin de son adresse. Sur Internet, cette adresse s'appelle le <strong>nom de domaine</strong>.
                    </p>
                    <p className="text-center font-semibold text-xl mt-4">Décortiquons une adresse ensemble :</p>
                    <div className="bg-white/70 p-4 rounded-lg text-center font-mono text-xl sm:text-2xl my-4 shadow">
                        www<span className="text-gray-400">.</span><span className="text-blue-600">magasindejouets</span><span className="text-gray-400">.</span><span className="text-red-500 font-bold">com</span>
                    </div>
                    <ul className="space-y-3 list-disc list-inside">
                        <li><strong>magasindejouets</strong> : C'est le nom principal, comme le nom de la famille qui habite la maison. C'est la partie unique de l'adresse !</li>
                        <li><strong className="text-red-500">.com</strong> : C'est la fin de l'adresse, et c'est très important ! Ça nous dit le <strong>type</strong> d'endroit. On appelle ça une "extension".
                            <ul className="pl-6 mt-2 space-y-1 text-base list-['👉'] list-inside">
                                <li><span className="font-semibold">.com</span> est pour les sites <strong>com</strong>merciaux (magasins).</li>
                                <li><span className="font-semibold">.org</span> est pour les <strong>org</strong>anisations (associations).</li>
                                <li><span className="font-semibold">.gouv</span> est pour le <strong>gouv</strong>ernement.</li>
                            </ul>
                        </li>
                    </ul>
                     <p className="text-center font-bold mt-6">
                        Maintenant, tu es prêt à aider Léo ! Dans le jeu, concentre-toi sur la fin de l'adresse pour choisir la bonne destination.
                    </p>
                </div>
                <button
                    onClick={() => setGameState('start')}
                    className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-full text-xl transition-transform duration-200 hover:scale-105"
                >
                    C'est parti !
                </button>
            </div>
        );
    }

    if (gameState === 'start') {
        return (
            <div className="text-center">
                <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">La Tournée du Facteur Léo</h1>
                <img src="https://www.svgrepo.com/show/493754/delivery.svg" alt="Léo le facteur" className="mx-auto h-56 mb-6" />
                <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                    Aide Léo à livrer ses colis aux bonnes adresses sur Internet ! Chaque adresse se termine différemment.
                    À toi de trouver la bonne terminaison pour chaque livraison !
                </p>
                <button
                    onClick={handleStartGame}
                    className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-8 rounded-full text-xl transition-transform duration-200 hover:scale-105"
                >
                    Commencer la livraison !
                </button>
            </div>
        );
    }

    if (gameState === 'end') {
        return (
            <div className="text-center">
                <h1 className="text-3xl md:text-4xl font-bold text-green-600 mb-4">Livraisons terminées !</h1>
                <img src="https://www.svgrepo.com/show/493770/winner.svg" alt="Trophée" className="mx-auto h-56 mb-6" />
                <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                    Félicitations ! Tu as aidé Léo à terminer sa tournée. Tu es maintenant un expert des noms de domaine !
                </p>
                <button
                    onClick={handleRestart}
                    className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-8 rounded-full text-xl transition-transform duration-200 hover:scale-105"
                >
                    Rejouer
                </button>
            </div>
        );
    }
    
    if (gameState === 'result' && roundData) {
        return (
             <div className="text-center">
                <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${isCorrect ? 'text-green-600' : 'text-red-500'}`}>
                    {isCorrect ? 'Bravo !' : 'Oups !'}
                </h2>
                <img 
                    src={isCorrect ? roundData.correctIllustration : roundData.incorrectIllustration} 
                    alt={isCorrect ? "Correct" : "Incorrect"} 
                    className="mx-auto h-40 mb-4" 
                />
                <p className="text-lg text-gray-700 mb-6 bg-yellow-100 p-4 rounded-lg max-w-3xl mx-auto">{isCorrect ? roundData.correctExplanation : roundData.incorrectExplanation}</p>
                <button
                    onClick={handleNextRound}
                    className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-full text-xl transition-transform duration-200 hover:scale-105"
                >
                    Continuer
                </button>
            </div>
        )
    }

    if (gameState === 'playing' && roundData) {
        return (
            <div className="text-center">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Tournée {currentRound + 1}/{DOMAIN_GAME_ROUNDS.length}</h2>
                <img src={roundData.image} alt="Colis à livrer" className="mx-auto h-32 mb-4"/>
                <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">{roundData.scenario}</p>
                
                <div className="flex flex-col md:flex-row justify-center gap-4 mb-8">
                    {roundData.choices.map((choice) => (
                        <button
                            key={choice}
                            onClick={() => handleSelectChoice(choice)}
                            className={`w-full md:w-auto font-mono py-4 px-6 rounded-lg border-4 transition-all duration-200 text-lg
                                ${selectedChoice === choice
                                    ? 'bg-yellow-400 border-yellow-500 scale-105'
                                    : 'bg-gray-200 border-gray-300 hover:bg-gray-300'
                                }`
                            }
                        >
                            {choice}
                        </button>
                    ))}
                </div>

                <button
                    onClick={handleCheckAnswer}
                    disabled={!selectedChoice}
                    className="bg-blue-500 text-white font-bold py-3 px-8 rounded-full text-xl transition-transform duration-200 hover:scale-105 disabled:bg-gray-400 disabled:cursor-not-allowed disabled:scale-100"
                >
                    Vérifier
                </button>
            </div>
        );
    }
    
    return null; // Fallback
};

export default Chapter3;
