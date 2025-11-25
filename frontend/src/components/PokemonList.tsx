import React, { useState, useEffect } from 'react';
import { Pokemon, PokemonListItem, PokemonListResponse } from '../types/pokemon';
import './PokemonList.css';

interface PokemonListProps {
  onPokemonSelect: (pokemon: Pokemon) => void;
}

const PokemonList: React.FC<PokemonListProps> = ({ onPokemonSelect }) => {
  const [pokemonList, setPokemonList] = useState<PokemonListItem[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [offset, setOffset] = useState<number>(0);
  const limit: number = 50;

  useEffect(() => {
    fetchPokemonList();
  }, [offset]);

  const fetchPokemonList = async (): Promise<void> => {
    setLoading(true);
    try {
      const response = await fetch(
        `http://localhost:3001/api/pokemon-list?limit=${limit}&offset=${offset}`
      );
      
      if (!response.ok) {
        throw new Error('Failed to fetch Pokémon list');
      }
      
      const data: PokemonListResponse = await response.json();
      setPokemonList(data.results);
    } catch (error: unknown) {
      console.error('Error fetching Pokémon list:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePokemonClick = async (pokemonName: string): Promise<void> => {
    try {
      const response = await fetch(`http://localhost:3001/api/pokemon/${pokemonName}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch Pokémon details');
      }
      
      const data: Pokemon = await response.json();
      onPokemonSelect(data);
    } catch (error: unknown) {
      console.error('Error fetching Pokémon details:', error);
    }
  };

  const formatName = (name: string): string => {
    return name.charAt(0).toUpperCase() + name.slice(1);
  };

  const handlePrevious = (): void => {
    setOffset(prev => Math.max(0, prev - limit));
  };

  const handleNext = (): void => {
    setOffset(prev => prev + limit);
  };

  return (
    <div className="pokemon-list">
      <div className="list-controls">
        <button 
          onClick={handlePrevious}
          disabled={offset === 0 || loading}
        >
          Previous
        </button>
        <span>Page {Math.floor(offset / limit) + 1}</span>
        <button 
          onClick={handleNext}
          disabled={loading}
        >
          Next
        </button>
      </div>

      {loading ? (
        <div className="loading">Loading Pokémon...</div>
      ) : (
        <div className="pokemon-grid">
          {pokemonList.map(pokemon => (
            <div
              key={pokemon.name}
              className="pokemon-grid-item"
              onClick={() => handlePokemonClick(pokemon.name)}
            >
              {formatName(pokemon.name)}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PokemonList;