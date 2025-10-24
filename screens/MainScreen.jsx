import React, { useState, useRef } from "react";
import { 
    View, 
    Text, 
    FlatList, 
    ActivityIndicator, 
    TouchableOpacity, 
    TextInput, 
    Image, 
    Alert 
} from "react-native";
import { TMDB_API_KEY } from '@env';
import globalStyles from "../styles/globalStyles";

export default function MainScreen({ navigation }) {
    const [moviesList, setMoviesList] = useState([]);
    const [loading, setLoading] = useState(false);
    const [movie, setMovie] = useState("");
    const inputRef = useRef(null);

    // Função para limpar a busca e voltar ao estado inicial
    const handleClearSearch = () => {
        setMoviesList([]);
        setMovie("");
        setTimeout(() => {
            if (inputRef.current) inputRef.current.focus();
        }, 100);
    };

    // Função para buscar filmes na API do TMDB
    async function getMovies() {
        // Validação do campo de busca
        if (movie.trim().length < 1) {
            Alert.alert("Invalid Input", "Please enter a valid movie name.");
            setMovie("");
            setTimeout(() => {
                if (inputRef.current) inputRef.current.focus();
            }, 100);
            return;
        }

        setLoading(true);
        
        try {
            const res = await fetch(
                `https://api.themoviedb.org/3/search/movie?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(movie)}&language=en-US`
            );
            const data = await res.json();

            if (data.results && data.results.length > 0) {
                setMoviesList(data.results);
                setMovie(""); // Limpa o campo de busca após pesquisa bem-sucedida
            } else {
                setMoviesList([]);
                Alert.alert("No Results", "No movies found with that name. Please try another search.");
            }
        } catch (error) {
            console.error("Error fetching movies:", error);
            setMoviesList([]);
            Alert.alert(
                "Error", 
                "Unable to fetch movies at this time. Please check your connection and try again."
            );
        } finally {
            setLoading(false);
        }
    }

    // Função para navegar para a tela de detalhes
    const handleMoviePress = (movieId) => {
        navigation.navigate('MovieDetails', { movieId });
    };

    // Renderização do item da lista
    const renderMovieItem = ({ item }) => {
        const releaseYear = item.release_date ? item.release_date.split('-')[0] : 'N/A';
        const overview = item.overview 
            ? (item.overview.length > 120 ? `${item.overview.substring(0, 120)}...` : item.overview)
            : 'No overview available.';
        
        return (
            <TouchableOpacity 
                style={globalStyles.movieCard}
                onPress={() => handleMoviePress(item.id)}
                activeOpacity={0.7}
            >
                {item.poster_path ? (
                    <Image 
                        source={{ uri: `https://image.tmdb.org/t/p/w200${item.poster_path}` }} 
                        style={globalStyles.posterImage}
                    />
                ) : (
                    <View style={globalStyles.posterPlaceholder}>
                        <Text style={globalStyles.posterPlaceholderText}>No Image</Text>
                    </View>
                )}
                
                <View style={globalStyles.movieInfo}>
                    <View>
                        <Text style={globalStyles.movieTitle} numberOfLines={2}>
                            {item.title}
                        </Text>
                        <Text style={globalStyles.movieYear}>
                            {releaseYear}
                        </Text>
                        <Text style={globalStyles.movieOverview} numberOfLines={3}>
                            {overview}
                        </Text>
                    </View>
                    
                    {item.vote_average > 0 && (
                        <View style={globalStyles.ratingContainer}>
                            <Text style={globalStyles.ratingText}>
                                ★ {item.vote_average.toFixed(1)}
                            </Text>
                        </View>
                    )}
                </View>
            </TouchableOpacity>
        );
    };

    // Componente de loading
    if (loading) {
        return (
            <View style={globalStyles.loadingContainer}>
                <ActivityIndicator size="large" color="#0f3460" />
                <Text style={globalStyles.loadingText}>Searching movies...</Text>
            </View>
        );
    }

    return (
        <View style={globalStyles.mainContainer}>
            {/* Header */}
            <View style={globalStyles.headerContainer}>
                <View style={globalStyles.headerTitleRow}>
                    {moviesList.length > 0 && (
                        <TouchableOpacity 
                            onPress={handleClearSearch}
                            style={globalStyles.backButton}
                            activeOpacity={0.7}
                        >
                            <Text style={globalStyles.backButtonText}>←</Text>
                        </TouchableOpacity>
                    )}
                    <View style={globalStyles.headerTextContainer}>
                        <Text style={globalStyles.headerTitle}>Movie Search</Text>
                        <Text style={globalStyles.headerSubtitle}>Discover your next favorite film</Text>
                    </View>
                </View>
            </View>

            {/* Campo de busca e botão */}
            <View style={globalStyles.searchContainer}>
                <View style={globalStyles.inputContainer}>
                    <TextInput
                        ref={inputRef}
                        style={globalStyles.input}
                        placeholder="Enter movie name"
                        placeholderTextColor="#b0b0b0"
                        value={movie}
                        onChangeText={setMovie}
                        onSubmitEditing={getMovies}
                        returnKeyType="search"
                    />
                </View>
                
                <TouchableOpacity 
                    style={globalStyles.searchButton}
                    onPress={getMovies}
                    activeOpacity={0.8}
                >
                    <Text style={globalStyles.searchButtonText}>Search</Text>
                </TouchableOpacity>
            </View>

            {/* Lista de filmes */}
            <FlatList
                data={moviesList}
                keyExtractor={(item) => item.id.toString()}
                renderItem={renderMovieItem}
                contentContainerStyle={globalStyles.listContainer}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={
                    <View style={globalStyles.emptyContainer}>
                        <Text style={globalStyles.emptyText}>
                            No movies to display.{'\n'}Search for your favorite films!
                        </Text>
                    </View>
                }
            />
        </View>
    );
}