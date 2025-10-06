
import React from 'react';

const StoryPanel: React.FC<{ image: string; title: string; children: React.ReactNode }> = ({ image, title, children }) => (
    <div className="flex flex-col md:flex-row items-center gap-8 mb-10 bg-blue-50/50 p-6 rounded-lg shadow-sm">
        <div className="md:w-1/3 flex-shrink-0 flex justify-center">
            <img src={image} alt={title} className="h-56" />
        </div>
        <div className="md:w-2/3 text-gray-700 text-lg space-y-3">
            <h2 className="text-2xl font-bold text-blue-800">{title}</h2>
            {children}
        </div>
    </div>
);

const Chapter4: React.FC = () => {
    return (
        <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 text-center">Chapitre 4: Les Architectes Secrets d'Internet</h1>
            
            <StoryPanel image="https://www.svgrepo.com/show/486337/mess.svg" title="Un Quartier un peu Bizarre">
                <p>
                    Léo arrive dans une partie étrange d'Internet. Sur sa tablette, un site de jeux est tout cassé, les boutons sont mélangés ! Sur l'ordinateur de son papa, tout semble normal. "C'est bizarre," se dit Léo. "Pourquoi ce site ne fonctionne pas partout ?"
                </p>
            </StoryPanel>

            <StoryPanel image="https://www.svgrepo.com/show/493748/robot.svg" title="La Rencontre avec Pixel">
                <p>
                    Soudain, un petit robot sympathique nommé Pixel roule vers lui. "Bonjour Léo ! Je suis un architecte du web. Je vois que tu as des soucis," dit Pixel d'une voix métallique joyeuse. "Ce quartier a été construit sans suivre les plans, c'est pour ça que c'est le bazar !"
                </p>
            </StoryPanel>

            <StoryPanel image="https://www.svgrepo.com/show/494396/rules.svg" title="Les Plans Secrets : Le W3C">
                <p>
                    "Des plans ?" demande Léo. "Oui !" répond Pixel. "Imagine si chaque constructeur de voitures mettait le volant à un endroit différent. Ce serait impossible de conduire ! Pour Internet, c'est pareil. C'est pourquoi il y a le <strong>World Wide Web Consortium</strong>, ou <strong>W3C</strong> pour les intimes."
                </p>
                <p>
                    "Le W3C, c'est un groupe de super-architectes qui dessine les 'plans' pour tout le monde. Ces règles s'appellent des <strong>standards</strong>. Elles expliquent comment bien construire les sites web."
                </p>
            </StoryPanel>

            <StoryPanel image="https://www.svgrepo.com/show/493771/happy-family.svg" title="Un Web pour Tout le Monde !">
                <p>
                    Pixel emmène Léo dans un autre quartier. Tout est parfait ! Les sites fonctionnent sur la tablette, sur le téléphone, et même pour les personnes qui ne peuvent pas voir et qui utilisent des machines spéciales pour lire les pages.
                </p>
                <p>
                    "Quand tout le monde suit les règles du W3C," explique Pixel, "Internet devient un endroit génial et accessible à <strong>tout le monde</strong>, peu importe qui ils sont ou comment ils se connectent. C'est ça, la magie des standards !"
                </p>
            </StoryPanel>

             <div className="mt-8 bg-green-100/50 p-6 rounded-lg text-center text-green-800 border border-green-200">
                <h2 className="text-2xl font-bold mb-2">La Leçon de Léo</h2>
                <p className="font-semibold text-lg">
                    Grâce au W3C, le web est comme une ville bien organisée où toutes les routes sont bien indiquées et toutes les maisons ont des portes assez grandes pour que tout le monde puisse entrer. C'est un gardien qui s'assure qu'Internet reste un endroit juste et facile à utiliser pour nous tous !
                </p>
            </div>
        </div>
    );
};

export default Chapter4;
