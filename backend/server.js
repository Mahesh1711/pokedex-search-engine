const express = require('express');
const cors = require('cors');
const axios = require('axios');
const NodeCache = require('node-cache');

// Initialize cache with 1-hour TTL and max 1000 items
const cache = new NodeCache({
    stdTTL: 3600,
    checkperiod: 600,
    maxKeys: 1000
});

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Helper function to format Pokémon data
function formatPokemonData(pokemonData) {
    return {
        id: pokemonData.id,
        name: pokemonData.name,
        height: pokemonData.height,
        weight: pokemonData.weight,
        base_experience: pokemonData.base_experience,
        abilities: pokemonData.abilities.map(ability => ({
            name: ability.ability.name,
            is_hidden: ability.is_hidden
        })),
        types: pokemonData.types.map(type => type.type.name),
        stats: pokemonData.stats.map(stat => ({
            name: stat.stat.name,
            base_stat: stat.base_stat
        })),
        sprites: {
            front_default: pokemonData.sprites.front_default,
            front_shiny: pokemonData.sprites.front_shiny,
            official_artwork: pokemonData.sprites.other['official-artwork']?.front_default || pokemonData.sprites.front_default
        },
        moves: pokemonData.moves.slice(0, 10).map(move => move.move.name)
    };
}

// Routes
app.get('/api/pokemon/:name', async (req, res) => {
    try {
        const pokemonName = req.params.name.toLowerCase();
        
        // Check cache first
        const cachedData = cache.get(pokemonName);
        if (cachedData) {
            console.log(`Serving ${pokemonName} from cache`);
            return res.json(cachedData);
        }

        // Fetch from PokeAPI
        const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);
        const formattedData = formatPokemonData(response.data);

        // Cache the data
        cache.set(pokemonName, formattedData);
        
        res.json(formattedData);
    } catch (error) {
        if (error.response && error.response.status === 404) {
            return res.status(404).json({ error: 'Pokemon not found' });
        }
        console.error('Error fetching Pokemon data:', error.message);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.get('/api/pokemon-list', async (req, res) => {
    try {
        const limit = req.query.limit || 50;
        const offset = req.query.offset || 0;
        
        const cacheKey = `pokemon-list-${limit}-${offset}`;
        const cachedData = cache.get(cacheKey);
        
        if (cachedData) {
            return res.json(cachedData);
        }

        const response = await axios.get(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`);
        const data = response.data;
        
        cache.set(cacheKey, data);
        res.json(data);
    } catch (error) {
        console.error('Error fetching Pokemon list:', error.message);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        timestamp: new Date().toISOString(),
        cacheStats: cache.getStats()
    });
});

// Cache statistics endpoint
app.get('/api/cache-stats', (req, res) => {
    res.json(cache.getStats());
});

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📊 Cache initialized with ${cache.getStats().keys} items`);
});