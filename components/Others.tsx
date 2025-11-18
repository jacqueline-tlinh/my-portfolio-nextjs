'use client';

import { useState, useEffect } from 'react';

interface PokemonType {
  type: {
    name: string;
  };
}

interface Pokemon {
  id: number;
  name: string;
  sprites: {
    front_default: string;
  };
  types: PokemonType[];
  base_experience: number;
  height: number;
  weight: number;
  typeColor: string;
  glowColor: string;
}

export default function Others() {
  const [pokemon, setPokemon] = useState<Pokemon[]>([]);

  useEffect(() => {
    const pokemonNames = [
      "eevee", "vaporeon", "jolteon", "flareon",
      "espeon", "umbreon", "leafeon", "glaceon", "sylveon"
    ];

    const typeColors: { [key: string]: string } = {
      normal: "#A8A77A", fire: "#EE8130", water: "#6390F0", electric: "#F7D02C",
      grass: "#7AC74C", ice: "#96D9D6", fighting: "#C22E28", poison: "#A33EA1",
      ground: "#E2BF65", flying: "#A98FF3", psychic: "#F95587", bug: "#A6B91A",
      rock: "#B6A136", ghost: "#735797", dragon: "#6F35FC", dark: "#705746",
      steel: "#B7B7CE", fairy: "#D685AD"
    };

    Promise.all(
      pokemonNames.map(name =>
        fetch(`https://pokeapi.co/api/v2/pokemon/${name}`).then(res => res.json())
      )
    ).then(data => {
      const enrichedData = data.map(p => ({
        ...p,
        typeColor: typeColors[p.types[0].type.name] || "#ccc",
        glowColor: `${typeColors[p.types[0].type.name] || "#ccc"}4D`
      }));
      setPokemon(enrichedData);
    });
  }, []);

  return (
    <section id="others" className="min-h-screen bg-gradient-to-b from-pink-100 to-yellow-100 py-20 px-6 fade-in scroll-section">
      <div className="container mx-auto text-center">
        <h2 className="text-4xl font-bold mb-8 text-gray-800">Other things about me</h2>
        <p className="text-gray-700 mb-6 text-lg">Here&apos;s my favourite Pokémon - Eevee and its evolutions.</p>
        
        <div id="pokemon-container" className="flex flex-wrap justify-center gap-6">
          {pokemon.length === 0 ? (
            <p className="text-gray-500">Loading Pokémon...</p>
          ) : (
            pokemon.map((p) => (
              <div 
                key={p.id} 
                className="relative group w-48 h-64 rounded-xl overflow-hidden border backdrop-blur-xl transition-all duration-300 hover:scale-105"
                style={{
                  background: 'rgba(255, 255, 255, 0.15)',
                  border: `1.5px solid ${p.typeColor}`,
                  boxShadow: `0 6px 25px ${p.glowColor}`,
                  transition: 'all 0.5s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = `0 8px 35px ${p.typeColor}80`;
                  const img = e.currentTarget.querySelector('img');
                  if (img) {
                    (img as HTMLElement).style.transform = 'scale(1.15)';
                    (img as HTMLElement).style.filter = `drop-shadow(0 0 15px ${p.typeColor})`;
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = `0 6px 25px ${p.glowColor}`;
                  const img = e.currentTarget.querySelector('img');
                  if (img) {
                    (img as HTMLElement).style.transform = 'scale(1)';
                    (img as HTMLElement).style.filter = 'none';
                  }
                }}
              >
                <div className="flex flex-col items-center justify-center text-center p-4 h-full relative z-10">
                  <img 
                    src={p.sprites.front_default} 
                    alt={p.name} 
                    className="w-28 h-28 mb-2 mt-2 transition-all duration-300 transform"
                    style={{
                      transform: 'scale(1)',
                      filter: 'none',
                      transition: 'all 0.5s'
                    }}
                  />
                  
                  <h3 className="capitalize font-semibold text-gray-900 text-lg transition-transform duration-300 transform translate-y-8 group-hover:translate-y-1">
                    {p.name}
                  </h3>
                  
                  <div className="text-sm text-gray-800 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-out delay-100 mt-1">
                    <p><strong>Type:</strong> {p.types.map(t => t.type.name).join(", ")}</p>
                    <p><strong>EXP:</strong> {p.base_experience}</p>
                    <p><strong>Height:</strong> {p.height * 10} cm</p>
                    <p><strong>Weight:</strong> {p.weight / 10} kg</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}