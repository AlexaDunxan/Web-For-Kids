
import React from 'react';

const HomePage: React.FC = () => {
    return (
        <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Le Voyage dans le Temps de Léo !</h1>
            <p className="text-lg text-gray-600 mb-6">
                Salut ! Je suis Léo, et je t'invite dans ma machine à remonter le temps pour une aventure incroyable.
                Ensemble, nous allons découvrir comment Internet est né, comment il fonctionne, et comment devenir un super-explorateur du web en toute sécurité !
                Clique sur les onglets pour commencer le voyage !
            </p>
            <img src="https://i.imgur.com/MtMygwV.jpeg" alt="Léo l'explorateur" className="mx-auto h-auto w-full max-w-3xl rounded-lg shadow-lg" />
        </div>
    );
};

export default HomePage;