import React, { useState } from 'react';
import './App.css';
import PokemonSearch from './components/PokemonSearch';
import PokemonCard from './components/PokemonCard';
import PokemonList from './components/PokemonList';
import { Pokemon } from './types/pokemon';

const App: React.FC = () => {
  const [selectedPokemon, setSelectedPokemon] = useState<Pokemon | null>(null);
  const [view, setView] = useState<'search' | 'browse'>('search');

  const handlePokemonSelect = (pokemon: Pokemon): void => {
    setSelectedPokemon(pokemon);
  };

  const handleSearchClick = (): void => {
    setView('search');
  };

  const handleBrowseClick = (): void => {
    setView('browse');
  };

  return (
    <div className="App">
      <header className="app-header">
        <div className="header-content">
          <h1>Pokédex Search Engine</h1>
          <nav className="nav-tabs">
            <button 
              className={`tab ${view === 'search' ? 'active' : ''}`}
              onClick={handleSearchClick}
            >
              Search
            </button>
            <button 
              className={`tab ${view === 'browse' ? 'active' : ''}`}
              onClick={handleBrowseClick}
            >
              Browse
            </button>
          </nav>
        </div>
      </header>

      <main className="main-content">
        {view === 'search' ? (
          <div className="search-view">
            <PokemonSearch onPokemonSelect={handlePokemonSelect} />
            {selectedPokemon && <PokemonCard pokemon={selectedPokemon} />}
          </div>
        ) : (
          <PokemonList onPokemonSelect={handlePokemonSelect} />
        )}
      </main>
    </div>
  );
};

export default App;