import React, { useState } from 'react';
import { Pokemon } from '../types/pokemon';
import './PokemonSearch.css';

interface PokemonSearchProps {
  onPokemonSelect: (pokemon: Pokemon) => void;
}

const PokemonSearch: React.FC<PokemonSearchProps> = ({ onPokemonSelect }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const searchPokemon = async (name: string) => {
    if (!name.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`http://localhost:3001/api/pokemon/${name.toLowerCase()}`);
      
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error(`Pokémon "${name}" not found!`);
        }
        throw new Error('Failed to fetch Pokémon data');
      }

      const data: Pokemon = await response.json();
      onPokemonSelect(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    searchPokemon(searchTerm);
  };

  return (
    <div className="pokemon-search">
      <form onSubmit={handleSubmit} className="search-form">
        <div className="search-input-group">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Enter Pokémon name (e.g., pikachu, charizard)"
            className="search-input"
            disabled={loading}
          />
          <button 
            type="submit" 
            className="search-button"
            disabled={loading || !searchTerm.trim()}
          >
            {loading ? 'Searching...' : 'Search'}
          </button>
        </div>
      </form>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      <div className="search-examples">
        <p>Try: pikachu, charizard, mewtwo, eevee, lucario</p>
      </div>
    </div>
  );
};

export default PokemonSearch;