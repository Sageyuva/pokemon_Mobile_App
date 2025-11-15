import axios from "axios";
import { useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Image, ScrollView, StyleSheet, Text, View } from "react-native";

interface PokemonDetails {
  name: string;
  image: string;
  height: number;
  weight: number;
  types: string[];
  stats: {
    name: string;
    value: number;
  }[];
  moves: string[];
  abilities: string[];
  id: number;
}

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
    fairy: '#EE99AC',
  };
  return typeColors[type.toLowerCase()] || '#68A090';
};

const getCardBackgroundColor = (types: string[]): string => {
  if (types.length === 0) return '#68A09080';
  return getTypeColor(types[0]) + '80';
};

const capitalizeFirst = (str: string) => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};

export default function PokemonDetails() {
  const { name } = useLocalSearchParams<{ name: string }>();
  const [pokemon, setPokemon] = useState<PokemonDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPokemonDetails = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${name}`);
        const data = response.data;

        setPokemon({
          name: data.name,
          image: data.sprites.other?.['official-artwork']?.front_default || 
                 data.sprites.front_default,
          height: data.height,
          weight: data.weight,
          types: data.types.map((type: { type: { name: string } }) => type.type.name),
          stats: data.stats.map((stat: { stat: { name: string }; base_stat: number }) => ({
            name: stat.stat.name.replace('-', ' '),
            value: stat.base_stat,
          })),
          moves: data.moves.slice(0, 20).map((move: { move: { name: string } }) => move.move.name),
          abilities: data.abilities.map((ability: { ability: { name: string } }) => ability.ability.name),
          id: data.id,
        });
      } catch (err) {
        setError('Failed to load Pokemon details');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (name) {
      fetchPokemonDetails();
    }
  }, [name]);

  if (loading) {
    return (
      <View style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#FFFFFF" />
          <Text style={styles.loadingText}>Loading Pokemon...</Text>
        </View>
      </View>
    );
  }

  if (error || !pokemon) {
    return (
      <View style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error || 'Pokemon not found'}</Text>
        </View>
      </View>
    );
  }

  const primaryTypeColor = pokemon.types.length > 0 ? getTypeColor(pokemon.types[0]) : '#68A090';

  return (
    <ScrollView 
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
    >
      {/* Header Card */}
      <View 
        style={[
          styles.headerCard,
          { backgroundColor: getCardBackgroundColor(pokemon.types) }
        ]}
      >
        <Text style={styles.pokemonId}>#{String(pokemon.id).padStart(3, '0')}</Text>
        <Image source={{ uri: pokemon.image }} style={styles.pokemonImage} />
        <Text style={styles.pokemonName}>{capitalizeFirst(pokemon.name)}</Text>
        <View style={styles.typesContainer}>
          {pokemon.types.map((type, index) => (
            <View 
              key={index} 
              style={[
                styles.typeBadge,
                { backgroundColor: getTypeColor(type) + 'CC' }
              ]}
            >
              <Text style={styles.typeText}>{capitalizeFirst(type)}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Stats Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Base Stats</Text>
        <View style={styles.statsContainer}>
          {pokemon.stats.map((stat, index) => (
            <View key={index} style={styles.statRow}>
              <Text style={styles.statName}>{capitalizeFirst(stat.name)}</Text>
              <View style={styles.statBarContainer}>
                <View 
                  style={[
                    styles.statBar,
                    { 
                      width: `${(stat.value / 255) * 100}%`,
                      backgroundColor: primaryTypeColor,
                    }
                  ]}
                />
              </View>
              <Text style={styles.statValue}>{stat.value}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Physical Attributes */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Physical Attributes</Text>
        <View style={styles.attributesContainer}>
          <View style={styles.attributeCard}>
            <Text style={styles.attributeLabel}>Height</Text>
            <Text style={styles.attributeValue}>{(pokemon.height / 10).toFixed(1)} m</Text>
          </View>
          <View style={styles.attributeCard}>
            <Text style={styles.attributeLabel}>Weight</Text>
            <Text style={styles.attributeValue}>{(pokemon.weight / 10).toFixed(1)} kg</Text>
          </View>
        </View>
      </View>

      {/* Abilities Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Abilities</Text>
        <View style={styles.abilitiesContainer}>
          {pokemon.abilities.map((ability, index) => (
            <View 
              key={index} 
              style={[
                styles.abilityBadge,
                { backgroundColor: primaryTypeColor + '80' }
              ]}
            >
              <Text style={styles.abilityText}>{capitalizeFirst(ability)}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Moves/Attacks Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Moves & Attacks</Text>
        <View style={styles.movesContainer}>
          {pokemon.moves.map((move, index) => (
            <View 
              key={index} 
              style={[
                styles.moveBadge,
                { backgroundColor: primaryTypeColor + '60' }
              ]}
            >
              <Text style={styles.moveText}>{capitalizeFirst(move.replace('-', ' '))}</Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#FFFFFF',
    marginTop: 16,
    fontSize: 16,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  errorText: {
    color: '#FF4444',
    fontSize: 18,
    textAlign: 'center',
  },
  headerCard: {
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    marginBottom: 24,
    borderWidth: 2,
    borderColor: '#333333',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  pokemonId: {
    fontSize: 16,
    color: '#FFFFFF88',
    fontWeight: '600',
    marginBottom: 8,
  },
  pokemonImage: {
    width: 200,
    height: 200,
    marginVertical: 16,
  },
  pokemonName: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 16,
    textShadowColor: '#000000',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  typesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
  },
  typeBadge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#FFFFFF88',
  },
  typeText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    textShadowColor: '#000000',
    textShadowOffset: { width: 0.5, height: 0.5 },
    textShadowRadius: 2,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 16,
    textShadowColor: '#000000',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  statsContainer: {
    backgroundColor: '#111111',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#333333',
  },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  statName: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    width: 100,
    textTransform: 'capitalize',
  },
  statBarContainer: {
    flex: 1,
    height: 8,
    backgroundColor: '#333333',
    borderRadius: 4,
    marginHorizontal: 12,
    overflow: 'hidden',
  },
  statBar: {
    height: '100%',
    borderRadius: 4,
  },
  statValue: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
    width: 40,
    textAlign: 'right',
  },
  attributesContainer: {
    flexDirection: 'row',
    gap: 16,
  },
  attributeCard: {
    flex: 1,
    backgroundColor: '#111111',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#333333',
  },
  attributeLabel: {
    color: '#FFFFFF88',
    fontSize: 14,
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  attributeValue: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  abilitiesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  abilityBadge: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#FFFFFF44',
  },
  abilityText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  movesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  moveBadge: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#FFFFFF33',
  },
  moveText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '500',
    textTransform: 'capitalize',
  },
});

