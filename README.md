# Pokepedia - Pokemon Explorer App

A modern, feature-rich Pokemon exploration application built with React Native and Expo. Browse through 151 original Pokemon, search for your favorites, and explore detailed information about each Pokemon.

![Pokepedia](https://img.shields.io/badge/React%20Native-0.81.5-blue) ![Expo](https://img.shields.io/badge/Expo-~54.0.23-black) ![TypeScript](https://img.shields.io/badge/TypeScript-~5.9.2-blue)

## 🎮 Features

### Home Screen
- **Pokemon Grid Display**: Browse Pokemon in a beautiful 2-column vertical grid layout
- **Type-Based Color Coding**: Each Pokemon card features a background color based on its primary type
- **Pokemon Information**: View Pokemon name, weight, and type badges on each card
- **Pagination**: Navigate through Pokemon with an intuitive pagination system (10 Pokemon per page)
- **Smooth Navigation**: Auto-scroll to top when changing pages

### Search Functionality
- **Real-Time Search**: Search for Pokemon by name or ID in real-time
- **API Integration**: Fetches Pokemon data directly from the PokeAPI
- **Smart Error Handling**: Displays "No result found" message when search yields no results
- **Loading States**: Visual feedback during search operations

### Pokemon Details Page
- **Comprehensive Information**: View detailed information about each Pokemon including:
  - Large Pokemon image (official artwork)
  - Pokemon ID number
  - Type badges with color coding
  - Base stats with visual progress bars (HP, Attack, Defense, Special Attack, Special Defense, Speed)
  - Physical attributes (Height and Weight)
  - Abilities list
  - Moves & Attacks (first 20 moves)
- **Type-Based Styling**: Details page adapts colors based on Pokemon type
- **Beautiful UI**: Modern, dark-themed interface with smooth animations

### Design Features
- **Dark Theme**: Sleek black background with modern card designs
- **Type Color System**: 18 different type colors for visual distinction
- **Responsive Layout**: Optimized for mobile devices
- **Smooth Animations**: Polished user experience with smooth transitions
- **Accessibility**: Large touch targets and clear visual hierarchy

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- npm or yarn
- Expo CLI (optional, but recommended)
- iOS Simulator (for Mac) or Android Emulator (for testing)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd sageleveling
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   # or
   npx expo start
   ```

4. **Run on your preferred platform**
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go app on your device
   - Press `w` for web browser

## 📱 Usage

### Browsing Pokemon
1. Open the app to see the home screen with Pokemon cards
2. Scroll through the grid to browse Pokemon
3. Use the pagination controls at the bottom to navigate between pages
4. Tap any Pokemon card to view detailed information

### Searching Pokemon
1. Use the search bar at the top of the home screen
2. Type a Pokemon name (e.g., "pikachu") or ID (e.g., "25")
3. Results appear automatically as you type
4. If no results are found, a "No result found" message is displayed

### Viewing Pokemon Details
1. Tap on any Pokemon card from the home screen
2. View comprehensive information including:
   - Stats with visual progress bars
   - Physical attributes
   - Abilities
   - Moves and attacks
3. Use the back button to return to the home screen

## 🛠️ Technology Stack

- **Framework**: React Native 0.81.5
- **Development Platform**: Expo ~54.0.23
- **Routing**: Expo Router ~6.0.14 (file-based routing)
- **Language**: TypeScript ~5.9.2
- **HTTP Client**: Axios 1.13.2
- **API**: [PokeAPI](https://pokeapi.co/)
- **Navigation**: React Navigation
- **Gestures**: React Native Gesture Handler

## 📁 Project Structure

```
sageleveling/
├── app/
│   ├── _layout.tsx          # Root layout with navigation configuration
│   ├── index.tsx             # Home screen with Pokemon list and search
│   └── pokemon/
│       └── [name].tsx        # Dynamic Pokemon details page
├── assets/                   # Images and static assets
├── app.json                  # Expo configuration
├── package.json              # Dependencies and scripts
└── README.md                 # This file
```

## 🎨 Key Components

### Home Screen (`app/index.tsx`)
- Pokemon grid display
- Search functionality
- Pagination controls
- Type color utilities

### Pokemon Details (`app/pokemon/[name].tsx`)
- Dynamic route for individual Pokemon
- Comprehensive Pokemon information display
- Stats visualization
- Type-based styling

## 🔌 API Integration

The app uses the [PokeAPI](https://pokeapi.co/) to fetch Pokemon data:
- **Base URL**: `https://pokeapi.co/api/v2/`
- **Endpoints Used**:
  - `/pokemon?limit=151` - Fetch list of first 151 Pokemon
  - `/pokemon/{name or id}` - Fetch individual Pokemon details

## 🎯 Features in Detail

### Type Color System
The app includes a comprehensive color palette for all 18 Pokemon types:
- Normal, Fire, Water, Electric, Grass, Ice
- Fighting, Poison, Ground, Flying, Psychic, Bug
- Rock, Ghost, Dragon, Dark, Steel, Fairy

### Pagination
- 10 Pokemon per page
- Shows previous, current, and next page numbers
- Previous/Next navigation arrows
- Auto-scrolls to top on page change
- Smart page number display

### Search
- Real-time search as you type
- Searches by Pokemon name or ID
- Case-insensitive search
- Loading indicators
- Error handling for no results

## 🚧 Development

### Available Scripts

```bash
npm start          # Start Expo development server
npm run android    # Start on Android emulator
npm run ios        # Start on iOS simulator
npm run web        # Start on web browser
npm run lint       # Run ESLint
```

### Code Style
- TypeScript for type safety
- ESLint for code quality
- Consistent component structure
- Reusable utility functions

## 📝 Notes

- The app fetches the first 151 Pokemon (Generation I)
- All Pokemon data is fetched from the PokeAPI
- Images use the official Pokemon artwork when available
- The app is optimized for mobile devices

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is private and not licensed for public use.

## 🙏 Acknowledgments

- [PokeAPI](https://pokeapi.co/) for providing the Pokemon data
- [Expo](https://expo.dev/) for the amazing development platform
- Pokemon Company for the Pokemon franchise

## 📧 Contact

For questions or support, please open an issue in the repository.

---

**Made with ❤️ using React Native and Expo**
