import React, { useEffect, useState } from 'react';
import { 
    View, 
    Text, 
    ScrollView, 
    Image, 
    ActivityIndicator, 
    TouchableOpacity 
} from 'react-native';
import { TMDB_API_KEY } from '@env';
import globalStyles from "../styles/globalStyles";

export default function MovieScreen({ route, navigation }) {
    const { movieId } = route.params;
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    // Função para buscar detalhes do filme na API
    useEffect(() => {
        fetchMovieDetails();
    }, [movieId]);

    const fetchMovieDetails = async () => {
        setLoading(true);
        setError(false);
        
        try {
            const response = await fetch(
                `https://api.themoviedb.org/3/movie/${movieId}?api_key=${TMDB_API_KEY}&language=en-US`
            );
            const data = await response.json();
            
            if (response.ok) {
                setMovie(data);
            } else {
                setError(true);
            }
        } catch (err) {
            console.error("Error fetching movie details:", err);
            setError(true);
        } finally {
            setLoading(false);
        }
    };

    // Função para converter minutos em horas e minutos
    const formatRuntime = (minutes) => {
        if (!minutes) return 'N/A';
        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;
        return `${hours}h ${mins}min`;
    };

    // Função para formatar a data
    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });
    };

    // Função para formatar valores monetários
    const formatCurrency = (value) => {
        if (!value) return 'N/A';
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
        }).format(value);
    };

    // Componente de loading
    if (loading) {
        return (
            <View style={globalStyles.detailLoadingContainer}>
                <ActivityIndicator size="large" color="#f39c12" />
                <Text style={globalStyles.loadingText}>Loading movie details...</Text>
            </View>
        );
    }

    // Componente de erro
    if (error || !movie) {
        return (
            <View style={globalStyles.errorContainer}>
                <Text style={globalStyles.errorText}>
                    Unable to load movie details.{'\n'}Please try again.
                </Text>
                <TouchableOpacity 
                    style={globalStyles.retryButton}
                    onPress={fetchMovieDetails}
                >
                    <Text style={globalStyles.retryButtonText}>Retry</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <ScrollView style={globalStyles.detailContainer}>
            {/* Poster/Backdrop do filme */}
            <View style={globalStyles.detailPosterContainer}>
                {movie.backdrop_path || movie.poster_path ? (
                    <Image 
                        source={{ 
                            uri: `https://image.tmdb.org/t/p/w500${movie.backdrop_path || movie.poster_path}` 
                        }} 
                        style={globalStyles.detailPosterImage}
                    />
                ) : (
                    <View style={globalStyles.detailPosterPlaceholder}>
                        <Text style={globalStyles.posterPlaceholderText}>No Image Available</Text>
                    </View>
                )}
                <View style={globalStyles.posterGradient} />
            </View>

            {/* Conteúdo principal */}
            <View style={globalStyles.detailContentContainer}>
                {/* Título */}
                <Text style={globalStyles.detailTitle}>{movie.title}</Text>
                
                {/* Título original (se diferente) */}
                {movie.original_title && movie.original_title !== movie.title && (
                    <Text style={globalStyles.detailYear}>
                        Original: {movie.original_title}
                    </Text>
                )}

                {/* Informações básicas (ano, avaliação, duração) */}
                <View style={globalStyles.detailInfoRow}>
                    <Text style={globalStyles.detailYear}>
                        {movie.release_date ? movie.release_date.split('-')[0] : 'N/A'}
                    </Text>
                    {movie.vote_average > 0 && (
                        <Text style={globalStyles.detailRating}>
                            ★ {movie.vote_average.toFixed(1)}/10
                        </Text>
                    )}
                    <Text style={globalStyles.detailRuntime}>
                        {formatRuntime(movie.runtime)}
                    </Text>
                </View>

                {/* Gêneros */}
                {movie.genres && movie.genres.length > 0 && (
                    <View>
                        <Text style={globalStyles.sectionTitle}>Genres</Text>
                        <View style={globalStyles.genresContainer}>
                            {movie.genres.map((genre) => (
                                <View key={genre.id} style={globalStyles.genreTag}>
                                    <Text style={globalStyles.genreText}>{genre.name}</Text>
                                </View>
                            ))}
                        </View>
                    </View>
                )}

                {/* Sinopse */}
                {movie.overview && (
                    <View>
                        <Text style={globalStyles.sectionTitle}>Overview</Text>
                        <Text style={globalStyles.detailOverview}>{movie.overview}</Text>
                    </View>
                )}

                {/* Data de lançamento */}
                {movie.release_date && (
                    <View style={globalStyles.detailInfoItem}>
                        <Text style={globalStyles.detailInfoLabel}>Release Date</Text>
                        <Text style={globalStyles.detailInfoText}>
                            {formatDate(movie.release_date)}
                        </Text>
                    </View>
                )}

                {/* Status */}
                {movie.status && (
                    <View style={globalStyles.detailInfoItem}>
                        <Text style={globalStyles.detailInfoLabel}>Status</Text>
                        <Text style={globalStyles.detailInfoText}>{movie.status}</Text>
                    </View>
                )}

                {/* Orçamento */}
                {movie.budget > 0 && (
                    <View style={globalStyles.detailInfoItem}>
                        <Text style={globalStyles.detailInfoLabel}>Budget</Text>
                        <Text style={globalStyles.detailInfoText}>
                            {formatCurrency(movie.budget)}
                        </Text>
                    </View>
                )}

                {/* Receita */}
                {movie.revenue > 0 && (
                    <View style={globalStyles.detailInfoItem}>
                        <Text style={globalStyles.detailInfoLabel}>Revenue</Text>
                        <Text style={globalStyles.detailInfoText}>
                            {formatCurrency(movie.revenue)}
                        </Text>
                    </View>
                )}

                {/* Companhias de produção */}
                {movie.production_companies && movie.production_companies.length > 0 && (
                    <View style={globalStyles.detailInfoItem}>
                        <Text style={globalStyles.detailInfoLabel}>Production Companies</Text>
                        <Text style={globalStyles.detailInfoText}>
                            {movie.production_companies.map(company => company.name).join(', ')}
                        </Text>
                    </View>
                )}

                {/* Países de produção */}
                {movie.production_countries && movie.production_countries.length > 0 && (
                    <View style={globalStyles.detailInfoItem}>
                        <Text style={globalStyles.detailInfoLabel}>Production Countries</Text>
                        <Text style={globalStyles.detailInfoText}>
                            {movie.production_countries.map(country => country.name).join(', ')}
                        </Text>
                    </View>
                )}

                {/* Idiomas */}
                {movie.spoken_languages && movie.spoken_languages.length > 0 && (
                    <View style={globalStyles.detailInfoItem}>
                        <Text style={globalStyles.detailInfoLabel}>Languages</Text>
                        <Text style={globalStyles.detailInfoText}>
                            {movie.spoken_languages.map(lang => lang.english_name).join(', ')}
                        </Text>
                    </View>
                )}

                {/* Popularidade e contagem de votos */}
                {(movie.popularity || movie.vote_count) && (
                    <View style={globalStyles.detailInfoItem}>
                        <Text style={globalStyles.detailInfoLabel}>Statistics</Text>
                        {movie.vote_count > 0 && (
                            <Text style={globalStyles.detailInfoText}>
                                {movie.vote_count.toLocaleString()} votes
                            </Text>
                        )}
                        {movie.popularity && (
                            <Text style={globalStyles.detailInfoText}>
                                Popularity: {movie.popularity.toFixed(1)}
                            </Text>
                        )}
                    </View>
                )}

                {/* Homepage/Website */}
                {movie.homepage && (
                    <View style={globalStyles.detailInfoItem}>
                        <Text style={globalStyles.detailInfoLabel}>Official Website</Text>
                        <Text style={globalStyles.detailInfoText}>{movie.homepage}</Text>
                    </View>
                )}
            </View>
        </ScrollView>
    );
}