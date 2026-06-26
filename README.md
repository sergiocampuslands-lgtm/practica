# Diario IA - Mental Health & Emotional Wellness Assistant

## 🎯 Project Overview

**Diario IA** is an interactive diary app that uses AI/NLP to analyze emotional tone from user's writings, detect long-term mood patterns, provide proactive suggestions, and generate shareable reports for healthcare providers while maintaining absolute privacy and data security.

### Target Users
- Young adults (18-35) experiencing stress, anxiety, or emotional challenges
- Primary Persona: "Ana, 24" - University student/professional experiencing anxiety and stress

## ✨ Core Features

1. **Diary Entry Management** - Write daily journal entries with rich text support
2. **Sentiment Analysis** - Automatic emotion analysis using AI/NLP
3. **Mood Pattern Detection** - Visual trends and pattern recognition over time
4. **Proactive Suggestions** - Personalized wellness recommendations
5. **Privacy & Security** - AES-256 encryption, biometric authentication
6. **Health Reports** - Shareable PDF reports for healthcare providers

## 🏗️ Technical Architecture

### Tech Stack
- **Framework**: React Native with Expo (cross-platform mobile)
- **UI Library**: React Native Paper (Material Design)
- **State Management**: Redux Toolkit
- **Navigation**: React Navigation
- **AI/ML**: @xenova/transformers (on-device NLP)
- **Storage**: AsyncStorage with encryption
- **Security**: expo-secure-store, react-native-keychain
- **Charts**: react-native-chart-kit

### Project Structure
```
diario-ia/
├── src/
│   ├── components/       # Reusable UI components
│   ├── screens/          # App screens
│   ├── navigation/       # Navigation configuration
│   ├── store/            # Redux store & slices
│   ├── services/         # API, AI, storage, security services
│   ├── utils/            # Helper functions
│   ├── hooks/            # Custom React hooks
│   ├── assets/           # Images, fonts, etc.
│   └── data/             # Static data (suggestions, etc.)
├── App.js                # Main app entry point
├── app.json              # Expo configuration
└── package.json          # Dependencies
```

## 📋 Functional Requirements

### FR-01: Diary Entry Management
- Text input (50-2000 characters)
- Rich text support (bold, italic)
- Optional mood tagging
- Auto timestamp
- Local encrypted storage
- Edit/delete within 24 hours

### FR-02: Sentiment Analysis
- Analysis within 2 seconds
- Detects 6 emotions: Joy, Sadness, Anxiety, Anger, Fear, Calm
- Confidence percentage display
- Color-coded primary emotion
- Works offline

### FR-03: Mood Pattern Detection
- Weekly/monthly views
- Interactive charts
- Pattern detection algorithms
- Exportable reports

### FR-04: Proactive Suggestions
- Emotion-matched suggestions
- Categories: Breathing exercises, Affirmations, Reflection questions, Activities
- 50+ suggestion library
- User feedback system

### FR-05: Privacy & Security
- AES-256 encryption at rest
- Biometric authentication
- Local storage only (default)
- One-tap data deletion

### FR-06: Health Report Generation
- Selectable date ranges
- Privacy-preserving (no raw entries)
- PDF format
- Password protection option

## 🚀 Getting Started

### Prerequisites
- Node.js >= 18.x
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator or Android Emulator (optional)

### Installation

```bash
# Install dependencies
npm install

# Start Expo development server
npm start

# Run on specific platform
npm run android
npm run ios
```

## 📱 Usage

1. **Write Entry**: Open the app and tap "New Entry"
2. **View Analysis**: Submit entry to see emotion analysis
3. **Track Patterns**: Navigate to "Insights" tab for mood trends
4. **Get Suggestions**: Receive personalized wellness tips
5. **Export Reports**: Generate health reports for providers

## 🔒 Privacy Commitment

- All data stored locally on your device
- No cloud sync by default
- Military-grade encryption
- You control your data completely

## 📄 License

MIT License - See LICENSE file for details

---

**Built with ❤️ for mental health awareness**
