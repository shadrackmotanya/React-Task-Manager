'use client';

import React, { useState, useEffect } from 'react';

// Define a basic interface for the Pokémon data we want to display
interface Pokemon {
  name: string;
  sprites: {
    front_default: string;
  };
  height: number;
  weight: number;
  types: Array<{
    type: {
      name: string;
    };
  }>;
}

export default function PokeSearcher() {
  // B. State Management
  const [searchInput, setSearchInput] = useState<string>('');
  const [pokemonData, setPokemonData] = useState<Pokemon | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // C. Side-Effect Synchronization (useEffect)
  useEffect(() => {
    // 1. The Guard: Prevent the effect from firing if the search input is empty.
    if (!searchInput.trim()) {
      setPokemonData(null);
      setErrorMessage(null);
      return;
    }

    // To prevent hitting the API on every single keystroke, we use a debounce mechanism.
    // This delays the API call by 500ms after the user stops typing.
    const delayDebounceFn = setTimeout(async () => {
      setIsLoading(true);
      setErrorMessage(null);

      try {
        // PokéAPI queries are case-sensitive and expect lowercase names
        const query = searchInput.toLowerCase().trim();
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${query}`);

        if (!response.ok) {
          throw new Error('Pokémon not found!');
        }

        const data: Pokemon = await response.json();
        setPokemonData(data);
      } catch (error: unknown) {
        setPokemonData(null);
        setErrorMessage(
          error instanceof Error ? error.message : 'An error occurred while fetching.'
        );
      } finally {
        setIsLoading(false);
      }
    }, 500);

    // Cleanup function: clears the timeout if the user types again before 500ms has passed.
    // This helps avoid race conditions and unnecessary network requests.
    return () => clearTimeout(delayDebounceFn);
  }, [searchInput]); // 2. The Watchdog: The effect only runs when searchInput changes.

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Poké-Searcher Dashboard</h1>
        <p style={styles.subtitle}>Type a Pokémon&apos;s name below to search in real-time.</p>
      </header>

      <main style={styles.main}>
        {/* Search Input field */}
        <div style={styles.searchContainer}>
          <input
            type="text"
            placeholder="e.g., Pikachu, Charizard, Ditto..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            style={styles.input}
          />
        </div>

        {/* Status Indicators & Data Display */}
        <div style={styles.displayArea}>
          {isLoading && <p style={styles.statusText}>Loading Pokémon details...</p>}

          {errorMessage && !isLoading && (
            <div style={styles.errorCard}>
              <p>{errorMessage}</p>
            </div>
          )}

          {pokemonData && !isLoading && !errorMessage && (
            <div style={styles.card}>
              <h2 style={styles.pokemonName}>
                {pokemonData.name.charAt(0).toUpperCase() + pokemonData.name.slice(1)}
              </h2>

              {pokemonData.sprites.front_default ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={pokemonData.sprites.front_default}
                  alt={pokemonData.name}
                  style={styles.sprite}
                />
              ) : (
                <p style={styles.noImage}>No image available</p>
              )}

              <div style={styles.statsContainer}>
                <div style={styles.statBox}>
                  <strong>Height:</strong> {pokemonData.height / 10} m
                </div>
                <div style={styles.statBox}>
                  <strong>Weight:</strong> {pokemonData.weight / 10} kg
                </div>
                <div style={styles.statBox}>
                  <strong>Type(s):</strong>{' '}
                  {pokemonData.types.map((t) => t.type.name).join(', ')}
                </div>
              </div>
            </div>
          )}

          {!searchInput && !isLoading && (
            <p style={styles.placeholderText}>Please enter a search term to begin.</p>
          )}
        </div>
      </main>
    </div>
  );
}

// Inline CSS styles for portability
const styles: { [key: string]: React.CSSProperties } = {
  container: {
    fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
    maxWidth: '600px',
    margin: '40px auto',
    padding: '20px',
    borderRadius: '12px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
    backgroundColor: '#ffffff',
    color: '#333',
  },
  header: {
    textAlign: 'center',
    marginBottom: '24px',
  },
  title: {
    fontSize: '2rem',
    color: '#e3350d',
    margin: '0 0 8px 0',
  },
  subtitle: {
    fontSize: '1rem',
    color: '#666',
    margin: 0,
  },
  main: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  searchContainer: {
    display: 'flex',
    justifyContent: 'center',
  },
  input: {
    width: '100%',
    padding: '12px 16px',
    fontSize: '1rem',
    borderRadius: '8px',
    border: '1px solid #ccc',
    outline: 'none',
    boxSizing: 'border-box',
  },
  displayArea: {
    minHeight: '200px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
  statusText: {
    fontSize: '1.1rem',
    color: '#555',
  },
  placeholderText: {
    color: '#888',
    fontStyle: 'italic',
  },
  errorCard: {
    padding: '16px',
    backgroundColor: '#ffe3e3',
    color: '#d12424',
    borderRadius: '8px',
    border: '1px solid #fac5c5',
    textAlign: 'center',
    width: '100%',
  },
  card: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '24px',
    border: '1px solid #e0e0e0',
    borderRadius: '8px',
    backgroundColor: '#f9f9f9',
    width: '100%',
    boxSizing: 'border-box',
  },
  pokemonName: {
    margin: '0 0 12px 0',
    fontSize: '1.8rem',
    color: '#2a2a2a',
  },
  sprite: {
    width: '120px',
    height: '120px',
    marginBottom: '16px',
  },
  noImage: {
    height: '120px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#999',
    marginBottom: '16px',
  },
  statsContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '12px',
    justifyContent: 'center',
    width: '100%',
  },
  statBox: {
    padding: '8px 12px',
    backgroundColor: '#eee',
    borderRadius: '6px',
    fontSize: '0.9rem',
    color: '#444',
  },
};
