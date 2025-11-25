import React from 'react';
import { Pokemon } from '../types/pokemon';
import './PokemonCard.css';

interface PokemonCardProps {
  pokemon: Pokemon;
}

const PokemonCard: React.FC<PokemonCardProps> = ({ pokemon }) => {
  const formatName = (name: string): string => {
    return name.charAt(0).toUpperCase() + name.slice(1);
  };

  const formatStatName = (statName: string): string => {
    return statName.split('-').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  };

  const getTypeColor = (type: string): string => {
    const typeColors: { [key: string]: string } = {
      normal: '#A8A878',
      fire: '#F08030',
      water: '#6890F0',
      electric: '#F8D030',
      grass: '#78C850',
      ice: '#98D8D8',
      fighting: '#C03028',
      poison: '#A040A0',
      ground: '#E0C068',
      flying: '#A890F0',
      psychic: '#F85888',
      bug: '#A8B820',
      rock: '#B8A038',
      ghost: '#705898',
      dragon: '#7038F8',
      dark: '#705848',
      steel: '#B8B8D0',
      fairy: '#EE99AC'
    };
    return typeColors[type] || '#68A090';
  };

  return (
    <div className="pokemon-card">
      <div className="pokemon-header">
        <div className="pokemon-images">
          <img 
            src={pokemon.sprites.official_artwork || pokemon.sprites.front_default} 
            alt={pokemon.name}
            className="main-image"
          />
          <div className="sprite-images">
            <img src={pokemon.sprites.front_default} alt={`${pokemon.name} front`} />
            <img src={pokemon.sprites.front_shiny} alt={`${pokemon.name} shiny`} />
          </div>
        </div>
        
        <div className="pokemon-basic-info">
          <h2>{formatName(pokemon.name)}</h2>
          <div className="pokemon-id">#{pokemon.id.toString().padStart(3, '0')}</div>
          
          <div className="types">
            {pokemon.types.map(type => (
              <span 
                key={type}
                className="type-badge"
                style={{ backgroundColor: getTypeColor(type) }}
              >
                {formatName(type)}
              </span>
            ))}
          </div>

          <div className="basic-stats">
            <div className="stat-item">
              <span className="stat-label">Height:</span>
              <span className="stat-value">{(pokemon.height / 10).toFixed(1)} m</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Weight:</span>
              <span className="stat-value">{(pokemon.weight / 10).toFixed(1)} kg</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Base Exp:</span>
              <span className="stat-value">{pokemon.base_experience}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="pokemon-details">
        <div className="stats-section">
          <h3>Base Stats</h3>
          <div className="stats-grid">
            {pokemon.stats.map(stat => (
              <div key={stat.name} className="stat-bar">
                <div className="stat-info">
                  <span className="stat-name">{formatStatName(stat.name)}</span>
                  <span className="stat-value">{stat.base_stat}</span>
                </div>
                <div className="stat-bar-container">
                  <div 
                    className="stat-bar-fill"
                    style={{ 
                      width: `${Math.min(100, (stat.base_stat / 255) * 100)}%`,
                      backgroundColor: stat.base_stat > 100 ? '#4CAF50' : '#2196F3'
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="abilities-section">
          <h3>Abilities</h3>
          <div className="abilities-list">
            {pokemon.abilities.map(ability => (
              <div key={ability.name} className="ability-item">
                <span className="ability-name">{formatName(ability.name)}</span>
                {ability.is_hidden && (
                  <span className="hidden-badge">Hidden</span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="moves-section">
          <h3>Moves</h3>
          <div className="moves-grid">
            {pokemon.moves.map(move => (
              <span key={move} className="move-badge">
                {formatName(move)}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PokemonCard;