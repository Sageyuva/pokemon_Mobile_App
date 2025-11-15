import axios from "axios";
import { Link } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import { ActivityIndicator, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";

interface Pokemon {
  name: string;
  url: string;
  image: string;
  types: string[];
  weight: number;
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
  if (types.length === 1) return getTypeColor(types[0]) + '80';
  // For dual types, blend the colors
  const color1 = getTypeColor(types[0]);
  const color2 = getTypeColor(types[1]);
  return color1 + '80'; // Use primary type for now, or implement color blending
};

const POKEMONS_PER_PAGE = 10;

export default function Home() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [filteredPokemons, setFilteredPokemons] = useState<Pokemon[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const scrollViewRef = useRef<ScrollView>(null);

  const fetchPokemons = async () => {
    try {
      const response = await axios.get("https://pokeapi.co/api/v2/pokemon?limit=151");
      const pokemonList = response.data.results;

      const pokemonDetails = await Promise.all(pokemonList.map(async (pokemon: { name: string; url: string }) => {
        const detailResponse = await axios.get(pokemon.url);
        return {
          name: pokemon.name,
          url: pokemon.url,
          image: detailResponse.data.sprites.front_default,
          types: detailResponse.data.types.map((type: { type: { name: string } }) => type.type.name),
          weight: detailResponse.data.weight,
        };
      }));
      
      setPokemons(pokemonDetails);
      setCurrentPage(1); // Reset to first page when data loads
    } catch (error) {
      console.error(error);
    }
  }

  const searchPokemon = async (query: string) => {
    if (!query.trim()) {
      setFilteredPokemons([]);
      setSearchError(null);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    setSearchError(null);
    setCurrentPage(1);

    try {
      const searchTerm = query.toLowerCase().trim();
      // Try to fetch by name or ID
      const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${searchTerm}`);
      
      const pokemonData: Pokemon = {
        name: response.data.name,
        url: `https://pokeapi.co/api/v2/pokemon/${response.data.id}/`,
        image: response.data.sprites.front_default,
        types: response.data.types.map((type: { type: { name: string } }) => type.type.name),
        weight: response.data.weight,
      };

      setFilteredPokemons([pokemonData]);
      setSearchError(null);
    } catch (error: any) {
      if (error.response?.status === 404) {
        setFilteredPokemons([]);
        setSearchError("No result found");
      } else {
        setFilteredPokemons([]);
        setSearchError("Error searching Pokemon");
      }
    } finally {
      setIsSearching(false);
    }
  };

  const handleSearchChange = (text: string) => {
    setSearchQuery(text);
    if (text.trim()) {
      searchPokemon(text);
    } else {
      setFilteredPokemons([]);
      setSearchError(null);
    }
  };

  useEffect(() => { 
    fetchPokemons();
  }, []);

  const capitalizeFirst = (str: string) => {
    return str.charAt(0).toUpperCase() + str.slice(1);
  };

  // Determine which Pokemon list to use (search results or all Pokemon)
  const displayPokemons = searchQuery.trim() ? filteredPokemons : pokemons;
  
  // Calculate pagination
  const totalPages = Math.ceil(displayPokemons.length / POKEMONS_PER_PAGE);
  const startIndex = (currentPage - 1) * POKEMONS_PER_PAGE;
  const endIndex = startIndex + POKEMONS_PER_PAGE;
  const currentPokemons = displayPokemons.slice(startIndex, endIndex);

  const scrollToTop = () => {
    scrollViewRef.current?.scrollTo({ y: 0, animated: true });
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
      scrollToTop();
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
      scrollToTop();
    }
  };

  const handlePageClick = (page: number) => {
    if (page !== currentPage) {
      setCurrentPage(page);
      scrollToTop();
    }
  };


  // Calculate display range
  const startRange = displayPokemons.length > 0 ? startIndex + 1 : 0;
  const endRange = Math.min(endIndex, displayPokemons.length);

  return (
    <View style={styles.container}>
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search Pokemon by name or ID..."
          placeholderTextColor="#888888"
          value={searchQuery}
          onChangeText={handleSearchChange}
          autoCapitalize="none"
          autoCorrect={false}
        />
        {isSearching && (
          <ActivityIndicator 
            size="small" 
            color="#5A9DFF" 
            style={styles.searchLoader}
          />
        )}
      </View>

      <ScrollView 
        ref={scrollViewRef}
        contentContainerStyle={styles.scrollContent}
      >
        {/* No Results Message */}
        {searchQuery.trim() && !isSearching && searchError && (
          <View style={styles.noResultsContainer}>
            <Text style={styles.noResultsText}>{searchError}</Text>
          </View>
        )}

        {/* Loading State */}
        {isSearching && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#5A9DFF" />
            <Text style={styles.loadingText}>Searching...</Text>
          </View>
        )}

        {/* Pokemon Grid */}
        {!isSearching && (
          <View style={styles.gridContainer}>
            {currentPokemons.length > 0 ? (
              currentPokemons.map((pokemon) => (
            <Link href={`/pokemon/${pokemon.name}`} key={pokemon.name} style={styles.link}>
              <View 
                style={[
                  styles.card,
                  { backgroundColor: getCardBackgroundColor(pokemon.types) }
                ]}
              >
                <Image 
                  source={{ uri: pokemon.image }} 
                  style={styles.pokemonImage} 
                />
                <View style={styles.cardContent}>
                  <Text style={styles.pokemonName}>{capitalizeFirst(pokemon.name)}</Text>
                  <Text style={styles.weightText}>
                    {(pokemon.weight / 10).toFixed(1)} kg
                  </Text>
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
              </View>
            </Link>
              ))
            ) : null}
          </View>
        )}
      </ScrollView>

      {/* Pagination Controls */}
      {!isSearching && totalPages > 1 && displayPokemons.length > 0 && (
        <View style={styles.paginationWrapper}>
          <View style={styles.paginationContainer}>
            {/* Previous Button */}
            <TouchableOpacity
              style={[
                styles.navButton,
                currentPage === 1 && styles.navButtonDisabled
              ]}
              onPress={handlePreviousPage}
              disabled={currentPage === 1}
              activeOpacity={0.7}
            >
              <Text style={[
                styles.navButtonText,
                currentPage === 1 && styles.navButtonTextDisabled
              ]}>
                ←
              </Text>
            </TouchableOpacity>

            {/* Page Numbers */}
            <View style={styles.pageNumbersContainer}>
              {/* Previous Page Number */}
              {currentPage > 1 && (
                <TouchableOpacity
                  style={styles.pageNumberButton}
                  onPress={() => handlePageClick(currentPage - 1)}
                  activeOpacity={0.7}
                >
                  <Text style={styles.pageNumberText}>
                    {currentPage - 1}
                  </Text>
                </TouchableOpacity>
              )}

              {/* Current Page Number */}
              <TouchableOpacity
                style={[styles.pageNumberButton, styles.pageNumberButtonActive]}
                activeOpacity={1}
              >
                <Text style={[styles.pageNumberText, styles.pageNumberTextActive]}>
                  {currentPage}
                </Text>
              </TouchableOpacity>

              {/* Next Page Number */}
              {currentPage < totalPages && (
                <TouchableOpacity
                  style={styles.pageNumberButton}
                  onPress={() => handlePageClick(currentPage + 1)}
                  activeOpacity={0.7}
                >
                  <Text style={styles.pageNumberText}>
                    {currentPage + 1}
                  </Text>
                </TouchableOpacity>
              )}
            </View>

            {/* Next Button */}
            <TouchableOpacity
              style={[
                styles.navButton,
                currentPage === totalPages && styles.navButtonDisabled
              ]}
              onPress={handleNextPage}
              disabled={currentPage === totalPages}
              activeOpacity={0.7}
            >
              <Text style={[
                styles.navButtonText,
                currentPage === totalPages && styles.navButtonTextDisabled
              ]}>
                →
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#111111',
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
  },
  searchInput: {
    flex: 1,
    height: 44,
    backgroundColor: '#2A2A2A',
    borderRadius: 12,
    paddingHorizontal: 16,
    color: '#FFFFFF',
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#444444',
  },
  searchLoader: {
    marginLeft: 12,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  loadingText: {
    color: '#FFFFFF',
    marginTop: 16,
    fontSize: 16,
  },
  noResultsContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  noResultsText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  link: {
    width: '48%',
    marginBottom: 16,
  },
  card: {
    borderRadius: 16,
    padding: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    borderWidth: 2,
    borderColor: '#333333',
    minHeight: 220,
  },
  pokemonImage: {
    width: 120,
    height: 120,
    marginBottom: 8,
  },
  cardContent: {
    width: '100%',
    alignItems: 'center',
  },
  pokemonName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 6,
    textShadowColor: '#000000',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
    textAlign: 'center',
  },
  weightText: {
    fontSize: 14,
    color: '#FFFFFFCC',
    marginBottom: 8,
    fontWeight: '500',
  },
  typesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 6,
  },
  typeBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 16,
    marginBottom: 4,
    borderWidth: 1,
    borderColor: '#FFFFFF88',
  },
  typeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '600',
    textShadowColor: '#000000',
    textShadowOffset: { width: 0.5, height: 0.5 },
    textShadowRadius: 2,
  },
  paginationWrapper: {
    backgroundColor: '#111111',
    borderTopWidth: 1,
    borderTopColor: '#333333',
    paddingVertical: 16,
  },
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  navButton: {
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
    backgroundColor: '#2A2A2A',
    borderWidth: 1,
    borderColor: '#444444',
  },
  navButtonDisabled: {
    opacity: 0.3,
    backgroundColor: '#1A1A1A',
  },
  navButtonText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '700',
  },
  navButtonTextDisabled: {
    color: '#666666',
  },
  pageNumbersContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 16,
  },
  pageNumberButton: {
    minWidth: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
    backgroundColor: '#2A2A2A',
    borderWidth: 1.5,
    borderColor: '#444444',
    marginHorizontal: 6,
  },
  pageNumberButtonActive: {
    backgroundColor: '#5A9DFF',
    borderColor: '#7AB3FF',
  },
  pageNumberText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  pageNumberTextActive: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 20,
  },
});
