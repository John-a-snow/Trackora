import React, { useState } from 'react';
import TrackageHero from './components/TrackageHero.jsx';
import TrainSearch from './components/TrainSearch.jsx';
import TrainDetails from '.components/TrainExplorer.jsx';
import TrainExplorer from './components/TrainExplorer.jsx';
import { TRAINS } from '.data/trains.js';

export default function App() {
    const [viewMode, setViewMode] = useState('home');
    const [selectedTrain, setSelectedTrain] = useState(null);

    const handleTrainSelect = (train) => {
        setSelectedTrain(train);
        setViewMode('details');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleOpenMapDirectly = () => {
        setSelectedTrain(null);
        setViewMode('explorer');
    };

    const handleOpenOnMap = (train) => {
        setSelectedTrain(train);
        setViewMode('explorer');
    };

    return (
        <div className="bg-[#08090c] text-zinc-100 min-h-screen">
            {viewMode === 'home' && (
            <TrackageHero
                onStartClick={() => setViewMode('search')}
                currentTrain={selectedTrain || TRAINS[0]}
                />
            )}

            {viewMode === 'search' && (
             <TrainSearch
                onSelectTrain={handleSelectTrain}
                onBackToHome={() => setViewMode('home')}
                onOpenMapDirectly={handleOpenMapDirectly}
             />
            )}

            {viewMode === 'details' && (
             <TrainDetails
                train={selectedTrain || TRAINS[0]}
                onBackToSearch={() => setViewMode('search')}
                onOpenOnMap={handleOpenOnMap}
                onSelectAnotherTrain={handleSelectTrain}
                />
            )}

            {viewMode === 'explorer' && (
             <TrainExplorer
                initialTrain={selectedTrain}
                onBackToSearch={() => setViewMode(selectedTrain ? 'details' : 'search')}
              />
            )}
        </div>
    );
}