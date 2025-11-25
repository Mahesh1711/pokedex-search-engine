export interface Pokemon {
  id: number;
  name: string;
  height: number;
  weight: number;
  base_experience: number;
  abilities: Ability[];
  types: string[];
  stats: Stat[];
  sprites: Sprites;
  moves: string[];
}

export interface Ability {
  name: string;
  is_hidden: boolean;
}

export interface Stat {
  name: string;
  base_stat: number;
}

export interface Sprites {
  front_default: string;
  front_shiny: string;
  official_artwork: string;
}

export interface PokemonListItem {
  name: string;
  url: string;
}

export interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonListItem[];
}