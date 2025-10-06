
import React, { useState } from 'react';

const URL_PARTS = [
    { part: 'https://', color: 'text-purple-600' },
    { part: 'www.chocoland.com', color: 'text-blue-600' },
    { part: '/gateau', color: 'text-green-600' },
    { part: '?id=5', color: 'text-orange-500' },
    { part: '#fraise', color: 'text-red-500' },
];

// Define an interface for type safety and clarity
interface ComicPanel {
    title: string;
    highlight: string;
    illustration: string;
    dialogue: { character: string; text: string }[];
    imageClassName?: string;
}

const comicPanels: ComicPanel[] = [
    {
        title: "La Carte Magique d'Internet",
        highlight: '',
        illustration: 'https://i.imgur.com/qmrd0yw.png',
        imageClassName: 'h-96 md:h-[450px] -mt-20 md:-mt-24 relative z-30', // Made responsive and adjusted position to overlap
        dialogue: [
            { character: 'Gardien', text: "Bonjour Léo ! Bienvenue à Chocoland. Je vois que tu as la carte du trésor : l'URL. C'est l'adresse magique pour trouver tout ce que tu veux sur Internet." },
            { character: 'Léo', text: "Wow ! Mais ça a l'air un peu compliqué à lire tout seul..." },
            { character: 'Gardien', text: "Ne t'inquiète pas ! Je suis là pour t'aider. On va la déchiffrer ensemble, morceau par morceau. Prêt pour l'aventure ?" },
        ],
    },
    {
        title: 'Le Laissez-passer Sécurisé',
        highlight: 'https://',
        illustration: 'https://i.imgur.com/P551ypx.png',
        imageClassName: 'h-64',
        dialogue: [
            { character: 'Léo', text: "D'accord ! Commençons par le début. C'est quoi ce 'https://' ?" },
            { character: 'Gardien', text: "C'est ton laissez-passer. Le 's' veut dire 'sécurisé'. C'est comme un passage secret magique qui protège ton voyage dans le pays de Chocoland !" },
        ],
    },
    {
        title: 'Le Domaine - Le Pays de Chocoland',
        highlight: 'www.chocoland.com',
        illustration: 'https://i.imgur.com/hkSi9hG.png',
        imageClassName: 'h-64',
        dialogue: [
            { character: 'Léo', text: "Super ! Donc 'www.chocoland.com', c'est le nom du pays ?" },
            { character: 'Gardien', text: "Exactement ! C'est le nom de domaine, le nom unique du pays sur la grande carte d'Internet. Le '.com' à la fin nous indique que c'est un pays de commerce, plein de magasins !" },
        ],
    },
    {
        title: 'Le Chemin - La Ville des Gâteaux',
        highlight: '/gateau',
        illustration: 'https://i.imgur.com/yYM8UOx.png',
        imageClassName: 'h-64',
        dialogue: [
            { character: 'Léo', text: "Génial ! La carte indique maintenant '/gateau'. C'est une direction ?" },
            { character: 'Gardien', text: "Oui ! C'est le chemin. Il t'indique dans quelle ville du grand pays Chocoland tu dois aller. Ici, c'est la délicieuse ville des Gâteaux." },
        ],
    },
    {
        title: 'Les Paramètres - L\'Adresse Précise',
        highlight: '?id=5',
        illustration: 'https://i.imgur.com/maWgV7v.png',
        imageClassName: 'h-64',
        dialogue: [
            { character: 'Léo', text: "On y est presque ! La carte me donne une indication secrète... C'est ce '?id=5' ?" },
            { character: 'Gardien', text: "Bien vu, petit explorateur ! C'est un paramètre. Ça commence toujours par un '?'. C'est comme l'adresse exacte dans la ville. Ici, tu cherches la pâtisserie qui porte le numéro 5." },
        ],
    },
    {
        title: 'Le Fragment - La Salle du Trésor',
        highlight: '#fraise',
        illustration: 'https://i.imgur.com/X1uAR1R.png',
        imageClassName: 'h-64',
        dialogue: [
            { character: 'Léo', text: "Wow, cette pâtisserie est immense ! Comment trouver le gâteau à la fraise ? Ah, la carte dit '#fraise' !" },
            { character: 'Gardien', text: "C'est ça ! Le dièse '#' est un fragment. C'est un passage magique qui te téléporte directement à la bonne étagère dans la pâtisserie pour trouver ton trésor. Direction les fraises !" },
        ],
    },
    {
        title: 'Case finale – Trésor trouvé !',
        highlight: '', // No highlight
        illustration: 'https://www.svgrepo.com/show/508933/internet.svg',
        imageClassName: 'h-64',
        dialogue: [
            { character: 'Léo', text: "Youpi ! Je l'ai ! Merci Gardien, maintenant je sais lire n'importe quelle carte magique sur Internet." },
            { character: 'Gardien', text: "Bravo Léo ! En comprenant chaque partie de la carte, tu es devenu un grand aventurier d'Internet. Plus aucun trésor ne te résistera !" },
        ],
    },
];

const SpeechBubble: React.FC<{ character: string, text: string, align: 'left' | 'right' }> = ({ character, text, align }) => {
    const isRight = align === 'right';
    return (
        <div className={`relative bg-white p-4 rounded-lg shadow-md border-2 border-gray-300 max-w-md ${isRight ? 'self-end' : 'self-start'}`}>
            <p className="text-gray-700">
                <strong className={isRight ? 'text-green-600' : 'text-blue-600'}>{character}:</strong> {text}
            </p>
            <div className={`absolute -bottom-4 w-0 h-0
                border-l-8 border-l-transparent
                border-r-8 border-r-transparent
                border-t-8 border-t-white
                ${isRight ? 'right-4' : 'left-4'}`}
            ></div>
        </div>
    );
};


const Chapter2: React.FC = () => {
    const [currentPanel, setCurrentPanel] = useState(0);
    const panel = comicPanels[currentPanel];

    return (
        <div className="w-full">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 text-center">Chapitre 2: La Carte du Trésor d'Internet</h1>

            <div className="bg-yellow-50/70 border-4 border-gray-800 rounded-lg p-4 sm:p-6 shadow-inner">
                {/* Always visible URL with highlighting */}
                <div className="bg-gray-100 p-4 rounded-lg mb-6 shadow-inner transition-all duration-300">
                    <p className="font-mono break-all text-center text-lg sm:text-xl md:text-2xl font-bold">
                        {URL_PARTS.map(({ part, color }) => (
                            <span 
                                key={part} 
                                className={`${color} transition-all duration-300 p-1 rounded
                                    ${panel.highlight === part ? 'bg-yellow-300' : 'bg-transparent'}`
                                }
                            >
                                {part}
                            </span>
                        ))}
                    </p>
                </div>

                {/* Comic Panel */}
                <div className="min-h-[250px] flex flex-col md:flex-row items-center justify-center gap-8">
                    <div className="w-full md:w-1/3 flex flex-col items-center justify-center text-center">
                        <h2 className="text-2xl font-bold text-gray-700 mb-4">{panel.title}</h2>
                        <img src={panel.illustration} alt={panel.title} className={`object-contain transition-all duration-300 ${panel.imageClassName || 'h-48'}`} />
                    </div>
                    <div className="w-full md:w-2/3 flex flex-col space-y-6">
                        {panel.dialogue.map((bubble, index) => (
                            <SpeechBubble
                                key={index}
                                character={bubble.character}
                                text={bubble.text}
                                align={bubble.character === 'Léo' ? 'right' : 'left'}
                            />
                        ))}
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <div className="flex justify-between items-center mt-6">
                <button
                    onClick={() => setCurrentPanel(p => p - 1)}
                    disabled={currentPanel === 0}
                    className="bg-gray-400 hover:bg-gray-500 text-white font-bold py-2 px-6 rounded-full transition disabled:bg-gray-300 disabled:cursor-not-allowed"
                >
                    Précédent
                </button>
                <span className="text-gray-600 font-semibold text-sm sm:text-base">Case {currentPanel + 1} / {comicPanels.length}</span>
                {currentPanel < comicPanels.length - 1 ? (
                    <button
                        onClick={() => setCurrentPanel(p => p + 1)}
                        className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-6 rounded-full transition"
                    >
                        Suivant
                    </button>
                ) : (
                    <button
                        onClick={() => setCurrentPanel(0)}
                        className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-6 rounded-full transition"
                    >
                        Recommencer
                    </button>
                )}
            </div>
        </div>
    );
};

export default Chapter2;
