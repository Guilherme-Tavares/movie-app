# 🎬 Movie Search App

A modern React Native application built with Expo that allows users to search for movies using the TMDB API.

Uma aplicação moderna em React Native construída com Expo que permite aos usuários buscar filmes usando a API do TMDB.

---

## 📱 Features / Funcionalidades

**English:**
- 🔍 Search for movies by name
- 📋 View search results with posters, titles, release years, and brief overviews
- ⭐ Display movie ratings
- 📱 Responsive and intuitive user interface
- 🎯 View detailed information about each movie including:
  - Full overview
  - Release date and runtime
  - Budget and revenue
  - Production companies and countries
  - Genres, languages, and statistics
  - Ratings and popularity
- 🔄 Loading indicators during API requests
- ⚠️ Error handling with user-friendly messages
- 🎨 Modern dark-themed UI design
- ↩️ Contextual navigation with back button

**Português:**
- 🔍 Buscar filmes por nome
- 📋 Visualizar resultados com posters, títulos, anos de lançamento e sinopses resumidas
- ⭐ Exibir avaliações dos filmes
- 📱 Interface responsiva e intuitiva
- 🎯 Visualizar informações detalhadas de cada filme incluindo:
  - Sinopse completa
  - Data de lançamento e duração
  - Orçamento e receita
  - Companhias e países de produção
  - Gêneros, idiomas e estatísticas
  - Avaliações e popularidade
- 🔄 Indicadores de carregamento durante requisições
- ⚠️ Tratamento de erros com mensagens amigáveis
- 🎨 Design moderno com tema escuro
- ↩️ Navegação contextual com botão de retorno

---

## 🚀 Getting Started / Começando

### Prerequisites / Pré-requisitos

**English:**
- Node.js (v14 or higher)
- npm or yarn
- Expo CLI
- A TMDB API key (get it free at [themoviedb.org](https://www.themoviedb.org/settings/api))

**Português:**
- Node.js (v14 ou superior)
- npm ou yarn
- Expo CLI
- Uma chave da API do TMDB (obtenha gratuitamente em [themoviedb.org](https://www.themoviedb.org/settings/api))

---

### Installation / Instalação

**English:**

1. **Clone the repository**
   ```bash
   git clone https://github.com/Guilherme-Tavares/movie-app.git
   cd movie-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   - Copy the `.env.example` file to `.env`:
     ```bash
     cp .env.example .env
     ```
   - Open `.env` and replace `your_api_key_here` with your actual TMDB API key:
     ```
     TMDB_API_KEY=your_actual_api_key_here
     ```

4. **Start the development server**
   ```bash
   npm start
   ```

5. **Run the app**
   - Press `w` to open in web browser
   - Press `a` to open in Android emulator
   - Press `i` to open in iOS simulator
   - Scan QR code with Expo Go app on your phone

---

**Português:**

1. **Clone o repositório**
   ```bash
   git clone https://github.com/Guilherme-Tavares/movie-app.git
   cd movie-app
   ```

2. **Instale as dependências**
   ```bash
   npm install
   ```

3. **Configure as variáveis de ambiente**
   - Copie o arquivo `.env.example` para `.env`:
     ```bash
     cp .env.example .env
     ```
   - Abra o `.env` e substitua `your_api_key_here` pela sua chave real da API do TMDB:
     ```
     TMDB_API_KEY=sua_chave_real_aqui
     ```

4. **Inicie o servidor de desenvolvimento**
   ```bash
   npm start
   ```

5. **Execute o aplicativo**
   - Pressione `w` para abrir no navegador web
   - Pressione `a` para abrir no emulador Android
   - Pressione `i` para abrir no simulador iOS
   - Escaneie o código QR com o app Expo Go no seu celular

---

## 📁 Project Structure / Estrutura do Projeto

```
movie-app/
├── screens/
│   ├── MainScreen.jsx      # Search screen with movie list
│   └── MovieScreen.jsx     # Movie details screen
├── styles/
│   └── globalStyles.js     # Global styles for the app
├── assets/                 # Images and other assets
├── App.js                  # Main app component with navigation
├── .env.example            # Environment variables template
├── .env                    # Your API key (not tracked by git)
├── babel.config.js         # Babel configuration
└── package.json            # Project dependencies
```

---

## 🛠️ Technologies Used / Tecnologias Utilizadas

- **React Native** - Mobile framework
- **Expo** - Development platform
- **React Navigation** - Navigation library (Native Stack Navigator)
- **TMDB API** - Movie database API
- **react-native-dotenv** - Environment variables management

---

## 🎨 Design

**English:**
- Modern dark theme with blue accents (#1a1a2e, #0f3460)
- Smooth animations and transitions
- Responsive layout for all screen sizes
- Touch-friendly interface with visual feedback

**Português:**
- Tema escuro moderno com acentos azuis (#1a1a2e, #0f3460)
- Animações e transições suaves
- Layout responsivo para todos os tamanhos de tela
- Interface amigável ao toque com feedback visual

---

## 📝 License / Licença

**English:**
This project is for educational purposes.

**Português:**
Este projeto é para fins educacionais.

---

## 👨‍💻 Author / Autor

**Guilherme Tavares**

---

## 🙏 Acknowledgments / Agradecimentos

**English:**
- [TMDB](https://www.themoviedb.org/) for providing the movie database API
- Expo team for the amazing development platform

**Português:**
- [TMDB](https://www.themoviedb.org/) por fornecer a API de banco de dados de filmes
- Equipe Expo pela incrível plataforma de desenvolvimento
