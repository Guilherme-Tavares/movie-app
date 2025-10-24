import { StyleSheet, Dimensions } from "react-native";

const { width } = Dimensions.get('window');

export default StyleSheet.create({
    // MainScreen Styles
    mainContainer: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    headerContainer: {
        backgroundColor: '#1a1a2e',
        paddingTop: 20,
        paddingBottom: 20,
        paddingHorizontal: 20,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    headerTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    backButton: {
        marginRight: 15,
        padding: 5,
    },
    backButtonText: {
        color: '#ffffff',
        fontSize: 28,
        fontWeight: 'bold',
    },
    headerTextContainer: {
        flex: 1,
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#ffffff',
        marginBottom: 5,
    },
    headerSubtitle: {
        fontSize: 14,
        color: '#b0b0b0',
    },
    searchContainer: {
        paddingHorizontal: 20,
        marginBottom: 20,
    },
    inputContainer: {
        backgroundColor: '#ffffff',
        borderRadius: 12,
        paddingHorizontal: 15,
        paddingVertical: 12,
        marginBottom: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 2,
        elevation: 3,
    },
    input: {
        fontSize: 16,
        color: '#1a1a2e',
    },
    searchButton: {
        backgroundColor: '#0f3460',
        borderRadius: 12,
        paddingVertical: 15,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    searchButtonText: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: 'bold',
        textTransform: 'uppercase',
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
    },
    loadingText: {
        marginTop: 15,
        fontSize: 16,
        color: '#0f3460',
    },
    listContainer: {
        paddingHorizontal: 20,
    },
    movieCard: {
        backgroundColor: '#ffffff',
        borderRadius: 12,
        marginBottom: 15,
        flexDirection: 'row',
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 3,
    },
    posterImage: {
        width: 100,
        height: 150,
        resizeMode: 'cover',
    },
    posterPlaceholder: {
        width: 100,
        height: 150,
        backgroundColor: '#e0e0e0',
        justifyContent: 'center',
        alignItems: 'center',
    },
    posterPlaceholderText: {
        color: '#757575',
        fontSize: 12,
        textAlign: 'center',
    },
    movieInfo: {
        flex: 1,
        padding: 12,
        justifyContent: 'space-between',
    },
    movieTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#1a1a2e',
        marginBottom: 5,
    },
    movieYear: {
        fontSize: 14,
        color: '#757575',
        marginBottom: 8,
    },
    movieOverview: {
        fontSize: 13,
        color: '#424242',
        lineHeight: 18,
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8,
    },
    ratingText: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#f39c12',
        marginLeft: 5,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 50,
    },
    emptyText: {
        fontSize: 16,
        color: '#757575',
        textAlign: 'center',
    },

    // MovieScreen Styles
    detailContainer: {
        flex: 1,
        backgroundColor: '#1a1a2e',
    },
    detailScrollView: {
        flex: 1,
    },
    detailPosterContainer: {
        width: '100%',
        height: 500,
        position: 'relative',
    },
    detailPosterImage: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    detailPosterPlaceholder: {
        width: '100%',
        height: '100%',
        backgroundColor: '#0f3460',
        justifyContent: 'center',
        alignItems: 'center',
    },
    posterGradient: {
        position: 'absolute',
        bottom: 0,
        width: '100%',
        height: 150,
        backgroundColor: 'rgba(26, 26, 46, 0.8)',
    },
    detailContentContainer: {
        padding: 20,
        backgroundColor: '#1a1a2e',
    },
    detailTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#ffffff',
        marginBottom: 10,
    },
    detailInfoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 15,
        flexWrap: 'wrap',
    },
    detailYear: {
        fontSize: 16,
        color: '#b0b0b0',
        marginRight: 15,
    },
    detailRating: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#f39c12',
        marginRight: 15,
    },
    detailRuntime: {
        fontSize: 16,
        color: '#b0b0b0',
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#ffffff',
        marginTop: 20,
        marginBottom: 10,
    },
    detailOverview: {
        fontSize: 15,
        color: '#d0d0d0',
        lineHeight: 24,
        marginBottom: 20,
    },
    genresContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginBottom: 20,
    },
    genreTag: {
        backgroundColor: '#0f3460',
        borderRadius: 20,
        paddingVertical: 8,
        paddingHorizontal: 15,
        marginRight: 10,
        marginBottom: 10,
    },
    genreText: {
        color: '#ffffff',
        fontSize: 14,
    },
    detailInfoItem: {
        marginBottom: 15,
    },
    detailInfoLabel: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#f39c12',
        marginBottom: 5,
    },
    detailInfoText: {
        fontSize: 15,
        color: '#d0d0d0',
        lineHeight: 22,
    },
    detailLoadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#1a1a2e',
    },
    errorContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#1a1a2e',
        padding: 20,
    },
    errorText: {
        fontSize: 18,
        color: '#ffffff',
        textAlign: 'center',
        marginBottom: 20,
    },
    retryButton: {
        backgroundColor: '#0f3460',
        borderRadius: 12,
        paddingVertical: 12,
        paddingHorizontal: 30,
    },
    retryButtonText: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: 'bold',
    },
})